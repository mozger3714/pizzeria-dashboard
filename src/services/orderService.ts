import { BASE_URL } from '../constants';

export async function getOrders(search = '', status: any = '') {
  let url = BASE_URL + '/orders?';
  if (search) url += 'q=' + search + '&';
  if (status !== '') url += 'status=' + status;
  const res = await fetch(url);
  const data = await res.json();
  console.log('orders', data);
  return data;
}

export async function deleteOrder(id: any) {
  await fetch(BASE_URL + '/orders/' + id, { method: 'DELETE' });
}

export async function updateOrder(order: any) {
  return fetch(BASE_URL + '/orders/' + order.id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  }).then((r) => r.json());
}

export async function cancelOrder(id: any) {
  return fetch(BASE_URL + '/orders/' + id, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 5 }),
  });
}
