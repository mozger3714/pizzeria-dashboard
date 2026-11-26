import api from './api';

export const fetchOrders = () => api.get('/orders');
export const fetchOrder = (id: any) => api.get('/orders/' + id);
export const updateOrder = (id: any, data: any) => api.put('/orders/' + id, data);
export const deleteOrder = (id: any) => api.delete('/orders/' + id);
