import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({ baseURL: API_BASE });

// Products
export const getProducts = (params = {}) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/products/${id}`);

// Users
export const createUser = (data) => api.post('/users', data);
export const loginUser = (email) => api.get(`/users/email/${encodeURIComponent(email)}`);

// Cart
export const getCart = (userId) => api.get(`/cart/${userId}`);
export const addToCart = (item) => api.post('/cart', item);
export const updateCartItem = (itemId, quantity) =>
    api.patch(`/cart/items/${itemId}`, null, { params: { quantity } });
export const removeFromCart = (itemId) => api.delete(`/cart/items/${itemId}`);
export const clearCart = (userId) => api.delete(`/cart/${userId}/clear`);

// Orders
export const createOrder = (order) => api.post('/orders', order);
export const getUserOrders = (userId) => api.get(`/orders/user/${userId}`);

// Payments
export const createPayment = (payment) => api.post('/payments', payment);
