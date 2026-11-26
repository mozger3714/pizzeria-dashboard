import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../../layout/Layout';
import PageTitle from '../../components/PageTitle';
import KitchenColumn from './KitchenColumn';

export default function KitchenView(props: any) {
  const [orders, setOrders] = useState<any[]>([]);

  const load = () => {
    axios.get(props.apiUrl + '/orders').then((res) => {
      setOrders(res.data);
    });
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 2000);
    return () => clearInterval(interval);
  }, []);

  const changeStatus = (order: any) => {
    axios.put(props.apiUrl + '/orders/' + order.id, { ...order, status: order.status + 1 }).then(() => load());
  };

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <PageTitle title="Kitchen" subtitle="Live view of the orders. Refreshes every 2 seconds." />
      <div className="kitchen-board">
        <KitchenColumn title="NEW" color="#1976d2" orders={orders.filter((o) => o.status === 0)} changeStatus={changeStatus} />
        <KitchenColumn title="PREPARING" color="#ed6c02" orders={orders.filter((o) => o.status === 1)} changeStatus={changeStatus} />
        <KitchenColumn title="IN THE OVEN" color="#d32f2f" orders={orders.filter((o) => o.status === 2)} changeStatus={changeStatus} />
        <KitchenColumn title="READY" color="#2e7d32" orders={orders.filter((o) => o.status === 3)} changeStatus={changeStatus} />
      </div>
    </Layout>
  );
}
