import { Container } from '@mui/material';
import Layout from '../../layout/Layout';
import OrdersPageContainer from './OrdersPageContainer';

export default function OrdersPage(props: any) {
  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Container maxWidth="md">
        <OrdersPageContainer user={props.user} role={props.role} currency={props.currency} apiUrl={props.apiUrl} />
      </Container>
    </Layout>
  );
}
