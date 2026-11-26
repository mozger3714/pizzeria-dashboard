import Layout from '../../layout/Layout';
import DashboardContainer from './DashboardContainer';

export default function DashboardPage(props: any) {
  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <DashboardContainer user={props.user} role={props.role} currency={props.currency} apiUrl={props.apiUrl} />
    </Layout>
  );
}
