import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, createOrder, createPayment, clearCart } from '../api/api';

function Checkout() {
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');
    const [method, setMethod] = useState('UPI');
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState('');

    const handlePlaceOrder = async () => {
        if (!userId) { navigate('/login'); return; }
        setLoading(true);
        try {
            const { data: cartItems } = await getCart(userId);
            if (!cartItems.length) {
                setMsg('Your cart is empty!');
                return;
            }

            const total = cartItems.reduce((s, i) => s + (i.price || 0) * i.quantity, 0);

            // Create one order per cart item (minimal approach)
            const orderPromises = cartItems.map((item) =>
                createOrder({
                    userId: Number(userId),
                    productId: item.productId,
                    quantity: item.quantity,
                    totalAmount: (item.price || 0) * item.quantity,
                })
            );
            const orders = await Promise.all(orderPromises);
            const firstOrderId = orders[0].data.id;

            // Create payment for total
            await createPayment({
                order_id: firstOrderId,
                user_id: Number(userId),
                amount: total,
                method,
            });

            await clearCart(userId);
            setMsg('🎉 Order placed successfully!');
            setTimeout(() => navigate('/'), 2000);
        } catch {
            setMsg('❌ Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!userId) return (
        <div className="page">
            <h1>Checkout</h1>
            <p>Please <a href="/login">log in</a> to continue.</p>
        </div>
    );

    return (
        <div className="page">
            <h1>Checkout</h1>
            <div className="checkout-card">
                <h2>Payment Method</h2>
                <div className="radio-group">
                    {['UPI', 'CREDIT_CARD', 'DEBIT_CARD', 'NET_BANKING', 'WALLET'].map((m) => (
                        <label key={m} className="radio-label">
                            <input
                                type="radio"
                                name="method"
                                value={m}
                                checked={method === m}
                                onChange={() => setMethod(m)}
                            />
                            {m.replace('_', ' ')}
                        </label>
                    ))}
                </div>
                <button className="btn btn-primary checkout-btn" onClick={handlePlaceOrder} disabled={loading}>
                    {loading ? 'Placing Order...' : 'Place Order'}
                </button>
                {msg && <p className="status-msg">{msg}</p>}
            </div>
        </div>
    );
}

export default Checkout;
