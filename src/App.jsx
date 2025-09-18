import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Profile from './components/Profile';
import ProtectedRoute from './components/ProtectedRoute';

function Home() {
    return <h1>Welcome to FinTrack</h1>;
}

function Navigation() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <nav>
            <Link to="/">Home</Link> |
            {!token ? (
                <>
                    <Link to="/register">Register</Link> |
                    <Link to="/login">Login</Link>
                </>
            ) : (
                <>
                    <Link to="/profile">Profile</Link> |
                    <button onClick={handleLogout}>Logout</button>
                </>
            )}
        </nav>
    );
}

function App() {
    return (
        <Router>
            <Navigation />
            <hr />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                {/* This is the protected route */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/profile" element={<Profile />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;