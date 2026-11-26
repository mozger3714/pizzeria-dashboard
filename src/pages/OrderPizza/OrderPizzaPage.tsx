import { Container } from '@mui/material';
import Layout from '../../layout/Layout';
import OrderWizard from './OrderWizard';
import Heading from '../../components/Heading';

export default function OrderPizzaPage(props: any) {
  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Container maxWidth="md">
        <Heading>Order your pizza online</Heading>
        <OrderWizard user={props.user} apiUrl={props.apiUrl} currency={props.currency} />
      </Container>
    </Layout>
  );
}
