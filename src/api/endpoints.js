import api from './axios';

// Auth & Config
export const sendRegisterOtpApi = (data) => api.post('/auth/send-otp', data);
export const verifyRegisterOtpApi = (data) => api.post('/auth/verify-otp', data);
export const getPublicConfig = () => api.get('/payments/config');

// Uploads (Cloudinary) & Payments (Razorpay)
export const uploadImageApi = (payload) => api.post('/uploads/image', payload);
export const createRazorpayOrderApi = (data) => api.post('/payments/create-order', data);
export const verifyRazorpayPaymentApi = (data) => api.post('/payments/verify', data);

// Tailors
export const getTailors = (params) => api.get('/tailors', { params });
export const getTailorById = (id, params) => api.get(`/tailors/${id}`, { params });
export const getMyTailorProfile = () => api.get('/tailors/me/profile');
export const updateMyTailorProfile = (data) => api.put('/tailors/me/profile', data);
export const addTailorReview = (tailorId, data) => api.post(`/tailors/${tailorId}/reviews`, data);

// Orders
export const createOrder = (data) => api.post('/orders', data);
export const getMyOrders = () => api.get('/orders/my');
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const updateOrderStatus = (id, data) => api.put(`/orders/${id}/status`, data);
export const raiseDispute = (id, data) => api.put(`/orders/${id}/dispute`, data);
export const resolveDispute = (id, data) => api.put(`/orders/${id}/resolve`, data);
export const reorderOrder = (id) => api.post(`/orders/${id}/reorder`);

// Fabrics
export const getFabrics = (params) => api.get('/fabrics', { params });
export const getFabricById = (id) => api.get(`/fabrics/${id}`);
export const calculateFabric = (data) => api.post('/fabrics/calculate', data);

// Appointments (At-home measurements)
export const bookAppointment = (data) => api.post('/appointments', data);
export const getMyAppointments = () => api.get('/appointments/my');
export const updateAppointmentStatus = (id, status) => api.put(`/appointments/${id}/status`, { status });
export const cancelAppointment = (id) => api.put(`/appointments/${id}/cancel`);

// Corporate
export const submitCorporateInquiry = (data) => api.post('/corporate', data);
export const getCorporateEstimate = (data) => api.post('/corporate/estimate', data);

// Measurements
export const getMeasurementProfiles = () => api.get('/measurements');
export const saveMeasurementProfile = (data) => api.post('/measurements', data);
export const updateMeasurementProfile = (id, data) => api.put(`/measurements/${id}`, data);
export const deleteMeasurementProfile = (id) => api.delete(`/measurements/${id}`);

// Admin Phase APIs
export const getAdminOverview = () => api.get('/admin/overview');
export const getAdminUsers = () => api.get('/admin/users');
export const toggleAdminUser = (id) => api.put(`/admin/users/${id}/toggle`);
export const getAdminTailors = () => api.get('/admin/tailors');
export const verifyAdminTailor = (id, payload) => api.put(`/admin/tailors/${id}/verify`, payload);
export const getAdminOrders = (status) => api.get('/admin/orders', { params: { status } });
export const getAdminFabrics = () => api.get('/admin/fabrics');
export const createAdminFabric = (data) => api.post('/admin/fabrics', data);
export const deleteAdminFabric = (id) => api.delete(`/admin/fabrics/${id}`);
export const getAdminCorporate = () => api.get('/admin/corporate');
export const updateAdminCorporate = (id, status) => api.put(`/admin/corporate/${id}`, { status });
export const getAdminAppointments = () => api.get('/admin/appointments');
