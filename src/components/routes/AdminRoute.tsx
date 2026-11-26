import { Alert } from 'react-bootstrap';
import Layout from '../../layout/Layout';
import { isSuperAdmin } from '../../permissions/SuperAdminPermission';

export default function AdminRoute(props: any) {
  if (isSuperAdmin(props.user)) {
    return props.children;
  }

  return (
    <Layout user={props.user} role={props.role} onLogout={props.onLogout} apiUrl={props.apiUrl}>
      <Alert variant="danger">
        <h1>403</h1>
        <p>You are not admin!</p>
      </Alert>
    </Layout>
  );
}
