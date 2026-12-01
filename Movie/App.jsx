import axios from "axios";
import { useState, useEffect, useRef, useCallback } from "react";

const style = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1rem",
};

export function App() {
    const [movies, setMovies] = useState([]);

    // Search states
    const [title, setTitle] = useState("");
    const [debouncedTitle, setDebouncedTitle] = useState("");

    // Infinite scroll states
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    const observer = useRef(null);

    const apiKey = import.meta.env.VITE_TMDB_API_KEY;

    // DEBOUNCING
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setDebouncedTitle(title);
        }, 900);

        return () => clearTimeout(timeoutId);
    }, [title]);

    // FETCH MOVIES
    const getMovies = useCallback(async () => {
        if (loading || !hasMore) return;

        try {
            setLoading(true);

            if (!apiKey) {
                throw new Error("Missing VITE_TMDB_API_KEY");
            }

            const res = await axios.get(
                "https://api.themoviedb.org/3/discover/movie",
                {
                    params: {
                        api_key: apiKey,
                        page: page,
                    },
                }
            );

            const newMovies = res.data.results || [];

            setMovies((prev) => [...prev, ...newMovies]);

            setHasMore(page < res.data.total_pages);
            setPage((prev) => prev + 1);

        } catch (err) {
            console.error("Error fetching movies:", err);
        } finally {
            setLoading(false);
        }
    }, [page, apiKey, loading, hasMore]);

    // INITIAL API CALL
    useEffect(() => {
        getMovies();
    }, []);

    // INFINITE SCROLL
    const lastMovieRef = useCallback(
        (node) => {
            if (loading) return;

            if (observer.current) {
                observer.current.disconnect();
            }

            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && hasMore && !loading) {
                    getMovies();
                }
            });

            if (node) {
                observer.current.observe(node);
            }
        },
        [loading, hasMore, getMovies]
    );

    // FILTER MOVIES USING DEBOUNCED TITLE
    const filteredMovies = movies.filter((movie) =>
        movie.title?.toLowerCase().includes(
            debouncedTitle.trim().toLowerCase()
        )
    );

    return (
        <div className="hf bg71">

            <div className="bh5 p2 fxc jsb bg50">
                <h3>Movies App</h3>

                <input
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="search title..."
                    className="w15"
                />

                <button>Logout</button>
            </div>

            <main className="p2 mt2" style={style}>

                {filteredMovies.map((data, index) => (
                    <div
                        key={data.id}
                        ref={
                            index === filteredMovies.length - 1
                                ? lastMovieRef
                                : null
                        }
                    >
                        {data.poster_path && (
                            <img
                                src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                                alt={data.title || "Movie poster"}
                                style={{
                                    width: "100%",
                                    height: "220px",
                                    objectFit: "cover",
                                }}
                            />
                        )}
                    </div>
                ))}

            </main>

            {loading && (
                <p style={{ textAlign: "center" }}>
                    Loading movies...
                </p>
            )}

            {!loading && filteredMovies.length === 0 && (
                <p style={{ textAlign: "center" }}>
                    No movies found!
                </p>
            )}

            {!hasMore && (
                <p style={{ textAlign: "center" }}>
                    No more movies!
                </p>
            )}

        </div>
    );
}