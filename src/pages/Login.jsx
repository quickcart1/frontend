import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, createUser } from '../api/api';

function Login() {
    const navigate = useNavigate();
    const [isRegister, setIsRegister] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg('');
        try {
            if (isRegister) {
                const { data } = await createUser(form);
                localStorage.setItem('userId', data.id);
                localStorage.setItem('userName', data.name);
                setMsg(`✅ Welcome, ${data.name}! Redirecting...`);
            } else {
                const { data } = await loginUser(form.email);
                localStorage.setItem('userId', data.id);
                localStorage.setItem('userName', data.name);
                setMsg(`✅ Welcome back, ${data.name}! Redirecting...`);
            }
            setTimeout(() => navigate('/'), 1500);
        } catch {
            setMsg('❌ Failed. Check your credentials or register.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page auth-page">
            <div className="auth-card">
                <h1>{isRegister ? 'Create Account' : 'Sign In'}</h1>
                <form onSubmit={handleSubmit} className="auth-form">
                    {isRegister && (
                        <>
                            <input name="name" placeholder="Full Name" required value={form.name} onChange={handleChange} className="form-input" />
                            <input name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} className="form-input" />
                        </>
                    )}
                    <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} className="form-input" />
                    <input name="password" type="password" placeholder="Password" required value={form.password} onChange={handleChange} className="form-input" />
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
                    </button>
                </form>
                {msg && <p className="status-msg">{msg}</p>}
                <p className="auth-toggle">
                    {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button className="link-btn" onClick={() => setIsRegister(!isRegister)}>
                        {isRegister ? 'Sign In' : 'Register'}
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;
