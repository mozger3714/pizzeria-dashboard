import { Alert, AlertTitle } from '@mui/material';
import Layout from '../../layout/Layout';

export default function DevRoute(props: any) {
  if (props.user?.role === 'developer' || props.user?.role === 'superadmin') {
    return props.children;
  }

  return (
    <Layout user={props.user} role={props.role} onLogout={props.onLogout} apiUrl={props.apiUrl}>
      <Alert severity="error" sx={{ fontSize: 24, p: 4 }}>
        <AlertTitle sx={{ fontSize: 32 }}>ACCESS DENIED</AlertTitle>
        You don't have permission to view this page. Please contact your administrator.
      </Alert>
    </Layout>
  );
}
