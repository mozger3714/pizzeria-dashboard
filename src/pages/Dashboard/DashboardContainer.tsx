import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import DashboardContent from './DashboardContent';
import Loader from '../../components/Loader';
import { API_URL } from '../../config';

export default function DashboardContainer(props: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  const { data: pizzasRes } = useQuery({
    queryKey: ['pizzas'],
    queryFn: () => axios.get(API_URL + '/pizzas'),
  });

  useEffect(() => {
    const load = () => {
      fetch(props.apiUrl + '/orders')
        .then((r) => r.json())
        .then((d) => {
          console.log('orders loaded', d.length);
          setOrders(d);
        });
      fetch(props.apiUrl + '/users')
        .then((r) => r.json())
        .then((d) => setUsers(d));
    };
    load();
    // refresh every 5 seconds so the dashboard is "live"
    setInterval(load, 5000);
  }, []);

  if (orders.length === 0) {
    return <Loader />;
  }

  return (
    <DashboardContent
      user={props.user}
      role={props.role}
      currency={props.currency}
      apiUrl={props.apiUrl}
      orders={orders}
      users={users}
      pizzas={pizzasRes?.data || []}
    />
  );
}
