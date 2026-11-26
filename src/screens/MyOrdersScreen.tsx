import { useEffect, useState } from 'react';
import { Container } from '@mui/material';
import Layout from '../layout/Layout';
import PageTitle from '../components/PageTitle';
import MyOrdersTable from './MyOrdersTable';
import CancelMyOrderDialog from '../components/dialogs/CancelMyOrderDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import { cancelOrder } from '../services/orderService';

export default function MyOrdersScreen(props: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toCancel, setToCancel] = useState<any>(null);

  const load = () => {
    fetch(props.apiUrl + '/orders')
      .then((r) => r.json())
      .then((all) => {
        const mine = all.filter((o: any) => o.userId == props.user.id);
        setOrders(mine);
        setLoading(false);
      });
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Container maxWidth="sm">
        <PageTitle title="My orders" subtitle={'You have ' + orders.length + ' orders'} />
        {loading ? <LoadingSpinner /> : <MyOrdersTable orders={orders} currency={props.currency} onCancel={(o: any) => setToCancel(o)} />}
      </Container>
      <CancelMyOrderDialog
        show={!!toCancel}
        onHide={() => setToCancel(null)}
        order={toCancel}
        onOk={async () => {
          await cancelOrder(toCancel.id);
          setToCancel(null);
          load();
        }}
      />
    </Layout>
  );
}
