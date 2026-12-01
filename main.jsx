import { StrictMode } from 'react';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const Home=lazy(()=>import('./StudentsApp/Home'));
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ToastContainer/>
        <Suspense fallback={<h1>Loading...</h1>}>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<h1>About</h1>}/>
        </Routes>
        </Suspense>
    </StrictMode>
);


