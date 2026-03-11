import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Product API functions
export const productAPI = {
  // Get all products
  getAllProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  // Get single product by ID
  getProductById: async (productId) => {
    const response = await api.get(`/products/${productId}`);
    return response.data;
  },

  // Create a new product
  createProduct: async (productData) => {
    const response = await api.post('/products', productData);
    return response.data;
  },

  // Update a product
  updateProduct: async (productId, productData) => {
    const response = await api.put(`/products/${productId}`, productData);
    return response.data;
  },

  // Delete a product
  deleteProduct: async (productId) => {
    const response = await api.delete(`/products/${productId}`);
    return response.data;
  },

  // Mock image upload for products (returns dummy URL)
  uploadImage: async (file) => {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      url: `https://picsum.photos/seed/${Date.now()}/600/400`,
      filename: file.name
    };
  }
};

// Review API functions
export const reviewAPI = {
  // Create a review
  createReview: async (productId, reviewData) => {
    const response = await api.post(`/products/${productId}/reviews`, reviewData);
    return response.data;
  },

  // Get reviews for a product
  getReviews: async (productId, params = {}) => {
    const response = await api.get(`/products/${productId}/reviews`, { params });
    return response.data;
  },

  // Vote on a review
  voteReview: async (reviewId, action) => {
    const response = await api.patch(`/reviews/${reviewId}/vote`, { action });
    return response.data;
  },

  // Mock image upload (returns dummy URL)
  uploadImage: async (file) => {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      url: `https://picsum.photos/seed/${Date.now()}/400/300`,
      filename: file.name
    };
  }
};

// Auth API functions
export const authAPI = {
  // Register a new user
  register: async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  // Login user
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Get current user
  getCurrentUser: async (token) => {
    const response = await api.get('/auth/me');
    return response.data;
  }
};

export default api;
