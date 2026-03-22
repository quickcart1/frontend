import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/api';

function Home() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async (query = {}) => {
        try {
            setLoading(true);
            const { data } = await getProducts(query);
            setProducts(data);
        } catch {
            setError('Could not load products. Make sure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts(search ? { search } : {});
    };

    return (
        <div className="page">
            <h1>Products</h1>
            <form className="search-form" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                />
                <button type="submit" className="btn btn-primary">Search</button>
                <button type="button" className="btn btn-secondary" onClick={() => { setSearch(''); fetchProducts(); }}>
                    Clear
                </button>
            </form>

            {loading && <p className="status-msg">Loading products...</p>}
            {error && <p className="status-msg error">{error}</p>}

            <div className="product-grid">
                {products.map((p) => (
                    <Link to={`/products/${p.id}`} key={p.id} className="product-card">
                        {p.imageUrl
                            ? <img src={p.imageUrl} alt={p.name} className="product-img" />
                            : <div className="product-img-placeholder">🛒</div>
                        }
                        <div className="product-info">
                            <h3>{p.name}</h3>
                            <p className="product-category">{p.category}</p>
                            <p className="product-price">₹{p.price?.toFixed(2)}</p>
                        </div>
                    </Link>
                ))}
                {!loading && products.length === 0 && (
                    <p className="status-msg">No products found.</p>
                )}
            </div>
        </div>
    );
}

export default Home;
