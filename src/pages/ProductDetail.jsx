import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct, addToCart } from '../api/api';

function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProduct(id)
            .then(({ data }) => setProduct(data))
            .catch(() => setProduct(null))
            .finally(() => setLoading(false));
    }, [id]);

    const handleAddToCart = async () => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            navigate('/login');
            return;
        }
        try {
            await addToCart({
                userId: Number(userId),
                productId: product.id,
                productName: product.name,
                price: product.price,
                quantity,
            });
            setMsg('✅ Added to cart!');
        } catch {
            setMsg('❌ Failed to add to cart.');
        }
    };

    if (loading) return <p className="status-msg">Loading...</p>;
    if (!product) return <p className="status-msg error">Product not found.</p>;

    return (
        <div className="page detail-page">
            <button className="btn btn-secondary back-btn" onClick={() => navigate(-1)}>← Back</button>
            <div className="detail-card">
                <div className="detail-img-placeholder">🛒</div>
                <div className="detail-info">
                    <span className="product-category">{product.category}</span>
                    <h1>{product.name}</h1>
                    <p className="product-desc">{product.description}</p>
                    <p className="detail-price">₹{product.price?.toFixed(2)}</p>
                    <p className="product-stock">
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                    </p>
                    <div className="qty-row">
                        <label htmlFor="qty">Qty:</label>
                        <input
                            id="qty"
                            type="number"
                            min="1"
                            max={product.stock}
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            className="qty-input"
                        />
                    </div>
                    <button className="btn btn-primary" onClick={handleAddToCart} disabled={product.stock === 0}>
                        Add to Cart
                    </button>
                    {msg && <p className="status-msg">{msg}</p>}
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;
