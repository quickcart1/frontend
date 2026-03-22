import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">⚡ QuickKart</Link>
            <div className="navbar-links">
                <Link to="/">Products</Link>
                <Link to="/cart">Cart</Link>
                <Link to="/login">Login</Link>
            </div>
        </nav>
    );
}

function App() {
    return (
        <div className="app">
            <Navbar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </main>
            <footer className="footer">
                <p>© 2026 QuickKart. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
