import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCart, removeFromCart, updateCartItem, clearCart } from '../api/api';

function Cart() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem('userId');

    const fetchCart = async () => {
        if (!userId) { setLoading(false); return; }
        try {
            const { data } = await getCart(userId);
            setItems(data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCart(); }, []);

    const handleRemove = async (itemId) => {
        await removeFromCart(itemId);
        setItems((prev) => prev.filter((i) => i.id !== itemId));
    };

    const handleQtyChange = async (itemId, qty) => {
        if (qty < 1) return;
        await updateCartItem(itemId, qty);
        setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity: qty } : i)));
    };

    const handleClear = async () => {
        await clearCart(userId);
        setItems([]);
    };

    const total = items.reduce((sum, i) => sum + (i.price || 0) * i.quantity, 0);

    if (!userId) return (
        <div className="page">
            <h1>Your Cart</h1>
            <p>Please <Link to="/login">log in</Link> to view your cart.</p>
        </div>
    );

    return (
        <div className="page">
            <h1>Your Cart</h1>
            {loading && <p className="status-msg">Loading cart...</p>}
            {!loading && items.length === 0 && (
                <p className="status-msg">Your cart is empty. <Link to="/">Shop now</Link></p>
            )}
            {items.length > 0 && (
                <>
                    <div className="cart-list">
                        {items.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-info">
                                    <h3>{item.productName || `Product #${item.productId}`}</h3>
                                    <p>₹{item.price?.toFixed(2)} each</p>
                                </div>
                                <div className="cart-item-controls">
                                    <button className="btn-icon" onClick={() => handleQtyChange(item.id, item.quantity - 1)}>−</button>
                                    <span>{item.quantity}</span>
                                    <button className="btn-icon" onClick={() => handleQtyChange(item.id, item.quantity + 1)}>+</button>
                                    <button className="btn-icon danger" onClick={() => handleRemove(item.id)}>🗑</button>
                                </div>
                                <p className="cart-item-subtotal">₹{((item.price || 0) * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                    <div className="cart-footer">
                        <div className="cart-total">Total: <strong>₹{total.toFixed(2)}</strong></div>
                        <div className="cart-actions">
                            <button className="btn btn-secondary" onClick={handleClear}>Clear Cart</button>
                            <Link to="/checkout" className="btn btn-primary">Proceed to Checkout →</Link>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;
