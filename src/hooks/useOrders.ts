import { useQuery } from '@tanstack/react-query';
import api from '../api/api';

export function useOrders() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/orders').then((r) => r.data),
  });
}
