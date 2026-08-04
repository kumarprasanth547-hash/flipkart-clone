import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  login: async (username, password) => {
    try {
      const response = await api.post('/auth/login', { username, password });
      return response.data;
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  },
  register: async (name, username, password) => {
    try {
      const response = await api.post('/auth/register', { name, username, password });
      return response.data;
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  }
};

export const productsAPI = {
  getProducts: async (params = {}) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (err) {
      return { success: false, products: [], message: err.message };
    }
  },
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  },
  createProduct: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  }
};

export const ordersAPI = {
  getOrders: async (username) => {
    try {
      const response = await api.get('/orders', { params: { username } });
      return response.data;
    } catch (err) {
      return { success: false, orders: [], message: err.message };
    }
  },
  createOrder: async (orderData) => {
    try {
      const response = await api.post('/orders', orderData);
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  },
  cancelOrder: async (orderId, reason) => {
    try {
      const response = await api.patch(`/orders/${orderId}/cancel`, { reason });
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  }
};

export const travelAPI = {
  searchFlights: async (from, to) => {
    try {
      const response = await api.get('/travel/flights', { params: { from, to } });
      return response.data;
    } catch (err) {
      return { success: false, flights: [], message: err.message };
    }
  },
  bookFlight: async (bookingData) => {
    try {
      const response = await api.post('/travel/book', bookingData);
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  }
};

export default api;
