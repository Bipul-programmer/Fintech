// This mimics an Axios client but operates natively using standard Browser fetch API.
const BASE_URL = 'http://localhost:5001/api/v1';

export const fetchApi = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Ready-to-go services
export const authService = {
  login: (credentials) => fetchApi('/users/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (userData) => fetchApi('/users/register', { method: 'POST', body: JSON.stringify(userData) }),
  getProfile: () => fetchApi('/users/profile', { method: 'GET' }),
  updateProfile: (profileData) => fetchApi('/users/profile', { method: 'PUT', body: JSON.stringify(profileData) }),
};

export const transactionService = {
  getAll: () => fetchApi('/transactions', { method: 'GET' }),
  create: (transactionData) => fetchApi('/transactions', { method: 'POST', body: JSON.stringify(transactionData) }),
};

export const expenseService = {
  getAll: () => fetchApi('/expenses', { method: 'GET' }),
  create: (expenseData) => fetchApi('/expenses', { method: 'POST', body: JSON.stringify(expenseData) }),
};

export const billService = {
  getAll: () => fetchApi('/bills', { method: 'GET' }),
  create: (billData) => fetchApi('/bills', { method: 'POST', body: JSON.stringify(billData) }),
  markAsPaid: (billId) => fetchApi(`/bills/${billId}/pay`, { method: 'PUT' }),
};
