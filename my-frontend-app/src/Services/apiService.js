import axios from 'axios';

// Tạo instance Axios
const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor để tự động gắn token vào mọi request
apiClient.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// =================== AUTH ===================
export const login = (username, password) => {
  return apiClient.post('/auth/login', { username, password });
};

export const register = (userData) => {
  return apiClient.post('/auth/register', userData);
};

// =================== PRODUCTS ===================
export const getProducts = () => apiClient.get('/products');

export const getProductById = (id) => apiClient.get(`/products/${id}`);

export const getRelatedProducts = (categoryId) =>
  apiClient.get(`/products/related/${categoryId}`);

export const getFeaturedProducts = () => apiClient.get('/products/featured');

export const getNewestProducts = () => apiClient.get('/products/newest');

export const getMostViewedProducts = () => apiClient.get('/products/most-viewed');

export const searchProducts = (query) =>
  apiClient.get(`/products/search?q=${query}`);

// =================== CATEGORIES ===================
export const getCategories = () => apiClient.get('/categories');

export const getCategoriesTree = () => apiClient.get('/categories/tree');

// API dùng hiển thị sản phẩm theo category
export const getProductsByCategoryId = (categoryId) =>
  apiClient.get(`/products/related/${categoryId}`);

// API lấy danh sách phẳng cho Admin
export const getCategoriesSimple = () => apiClient.get('/categories/simple');

// =================== CART ===================
export const getCart = () => apiClient.get('/cart');

export const addToCart = (productId, quantity) =>
  apiClient.post('/cart/items', { productId, quantity });

export const updateCartItem = (cartItemId, quantity) =>
  apiClient.put(`/cart/items/${cartItemId}`, { quantity });

export const removeFromCart = (cartItemId) =>
  apiClient.delete(`/cart/items/${cartItemId}`);

// =================== USER PROFILE ===================
export const getUserProfile = () => apiClient.get('/users/profile');

export const updateUserProfile = (profileData) =>
  apiClient.put('/users/profile', profileData);

// =================== ADMIN ===================
export const checkAdmin = () => apiClient.get('/users/check-admin');

export const createProduct = (productData) =>
  apiClient.post('/products', productData);

export const updateProduct = (id, productData) =>
  apiClient.put(`/products/${id}`, productData);

export const deleteProduct = (id) =>
  apiClient.delete(`/products/${id}`);

export default apiClient;
