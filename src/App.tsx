import { useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import OrderPizzaPage from './pages/OrderPizza/OrderPizzaPage';
import KitchenView from './views/Kitchen/KitchenView';
import MenuView from './views/Menu/MenuView';
import MenuAdminView from './views/MenuAdmin/MenuAdminView';
import CustomersView from './views/Customers/CustomersView';
import InventoryView from './views/Inventory/InventoryView';
import MyOrdersScreen from './screens/MyOrdersScreen';
import ProfileScreen from './screens/ProfileScreen';
import ReportsScreen from './screens/ReportsScreen';
import DevToolsScreen from './screens/DevToolsScreen';
import StaffScreen from './screens/admin/StaffScreen';
import UsersRolesScreen from './screens/admin/UsersRolesScreen';
import FinanceScreen from './screens/admin/FinanceScreen';
import AuditLogScreen from './screens/admin/AuditLogScreen';
import SettingsScreen from './screens/admin/SettingsScreen';
import ProtectedRoute from './components/routes/ProtectedRoute';
import DevRoute from './components/routes/DevRoute';
import AdminRoute from './components/routes/AdminRoute';
import { UserContext } from './context/UserContext';
import { DeveloperPermission } from './permissions/DeveloperPermission';
import { API_URL } from './config';

function App() {
  const [user, setUser] = useState<any>(JSON.parse(localStorage.getItem('user') || 'null'));
  const role = user?.role;
  const currency = '$';
  const apiUrl = API_URL;
  const userContextValue = useMemo(() => ({ user, setUser }), [user]);

  const onLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    setUser(null);
    window.location.href = '/login';
  };

  console.log('App render', user);

  return (
    <UserContext.Provider value={userContextValue}>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/login" element={<LoginPage setUser={setUser} />} />
          <Route path="/" element={<Navigate to="/menu" />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute user={user}>
                <DevRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <Dashboard user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </DevRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute user={user}>
                <DevRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <Orders user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </DevRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/kitchen"
            element={
              <ProtectedRoute user={user}>
                <DevRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <KitchenView user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </DevRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/menu"
            element={
              <ProtectedRoute user={user}>
                <MenuView user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order"
            element={
              <ProtectedRoute user={user}>
                <OrderPizzaPage user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-orders"
            element={
              <ProtectedRoute user={user}>
                <MyOrdersScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute user={user}>
                <ProfileScreen user={user} setUser={setUser} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/menu-admin"
            element={
              <ProtectedRoute user={user}>
                <DevRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <MenuAdminView user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </DevRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/customers"
            element={
              <ProtectedRoute user={user}>
                <DevRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <CustomersView user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </DevRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/inventory"
            element={
              <ProtectedRoute user={user}>
                <DevRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <InventoryView user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </DevRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute user={user}>
                <DevRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <ReportsScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </DevRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dev-tools"
            element={
              <ProtectedRoute user={user}>
                {DeveloperPermission ? (
                  <DevToolsScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                ) : (
                  <Navigate to="/" />
                )}
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff"
            element={
              <ProtectedRoute user={user}>
                <AdminRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <StaffScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </AdminRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute user={user}>
                <AdminRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <UsersRolesScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </AdminRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/finance"
            element={
              <ProtectedRoute user={user}>
                <AdminRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <FinanceScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </AdminRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/audit-log"
            element={
              <ProtectedRoute user={user}>
                <AdminRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <AuditLogScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </AdminRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute user={user}>
                <AdminRoute user={user} role={role} onLogout={onLogout} apiUrl={apiUrl}>
                  <SettingsScreen user={user} role={role} currency={currency} apiUrl={apiUrl} onLogout={onLogout} />
                </AdminRoute>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
    </UserContext.Provider>
  );
}

export default App;
