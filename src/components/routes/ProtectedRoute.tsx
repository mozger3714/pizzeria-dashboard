import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ user, children }: any) {
  if (!user && localStorage.getItem('isLoggedIn') !== 'true') {
    return <Navigate to="/login" />;
  }
  return children;
}
