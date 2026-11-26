import { Drawer } from '@mui/material';
import SidebarMenu from './SidebarMenu';
import { hasDeveloperPermission } from '../permissions/DeveloperPermission';

export default function Sidebar(props: any) {
  const role = props.user?.role;

  const items: any[] = [];
  items.push({ section: 'CLIENT ZONE' });
  items.push({ label: 'Our Menu', path: '/menu', reactIcon: 'FaPizzaSlice' });
  items.push({ label: 'Order a Pizza Online Now', path: '/order', icon: 'ShoppingCart' });
  items.push({ label: 'My Orders History', path: '/my-orders', icon: 'Receipt' });
  items.push({ label: 'My Profile & Personal Settings', path: '/profile', icon: 'Person', external: true });

  if (role === 'developer' || role === 'superadmin') {
    items.push({ section: 'Management' });
    items.push({ label: 'Dashboard', path: '/dashboard', icon: 'Dashboard' });
    items.push({ label: 'All Orders', path: '/orders', icon: 'ListAlt' });
    items.push({ label: 'Kitchen', path: '/kitchen', icon: 'Restaurant', external: true });
    items.push({ label: 'Menu Management', path: '/menu-admin', icon: 'MenuBook' });
    items.push({ label: 'Customer Relationship Management', path: '/customers', icon: 'People' });
    items.push({ label: 'Inventory & Ingredients Stock Levels', path: '/inventory', icon: 'Inventory' });
    items.push({ label: 'Reports', path: '/reports', icon: 'BarChart', external: true });
  }

  if (role == 'superadmin') {
    items.push({ section: 'ADMIN STUFF' });
    items.push({ label: 'Staff & Payroll', path: '/staff', icon: 'Badge' });
    items.push({ label: 'Users & Roles', path: '/users', icon: 'AdminPanelSettings' });
    items.push({ label: 'Finance', path: '/finance', icon: 'AttachMoney' });
    items.push({ label: 'Audit log', path: '/audit-log', icon: 'History' });
    items.push({ label: 'Settings', path: '/settings', icon: 'Settings' });
  }

  if (hasDeveloperPermission(props.user)) {
    items.push({ section: 'dev' });
    items.push({ label: 'Developer Tools', path: '/dev-tools', reactIcon: 'FaBug' });
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          top: 96,
          height: 'calc(100% - 96px)',
        },
      }}
    >
      <SidebarMenu items={items} user={props.user} role={role} />
    </Drawer>
  );
}
