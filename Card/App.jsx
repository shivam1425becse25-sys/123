import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [search, setSearch] = useState("");

  const ports = ["Port 1", "Port 2"];

  const filteredPorts = ports.filter((port) =>
    port.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`h100 ${darkMode ? "bgr" : "bg10"}`}>

      {/* HEADER */}
      <header className="fx jsb fxc bg50 p2 w100">

        {/* LOGO */}
        <div className="w15">
          <h2>MY LOGO</h2>
        </div>

        {/* SEARCH BAR */}
        <div className="w40">
          <input
            type="text"
            placeholder="Search ports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* BUTTONS */}
        <div className="fx fxc">
          <button
            className="btn2 bg20"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <button
            className="btn2 bg20"
            onClick={() => setIsLoggedIn(!isLoggedIn)}
          >
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </div>

      </header>

      {/* MAIN */}
      <main className="fxc h95">

        {/* CARD */}
        <div className={`card2 fy fxc p2 ${darkMode ? "bg70" : "bg10"}`}>

          <h2>Available Ports</h2>

          {filteredPorts.length > 0 ? (
            filteredPorts.map((port, index) => (
              <div className="b1 p2 w100 fxc" key={index}>
                {port}
              </div>
            ))
          ) : (
            <p>No ports found</p>
          )}

        </div>

      </main>

    </div>
  );
}

export default App;