import api from './api';

export const getPizzas = () => api.get('/pizzas').then((r) => r.data);
export const getPizza = (id: any) => api.get('/pizzas/' + id).then((r) => r.data);
