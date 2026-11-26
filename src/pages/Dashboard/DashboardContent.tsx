import { Typography } from '@mui/material';
import Title from '../../components/Title';
import DashboardStats from './DashboardStats';
import DashboardCharts from './DashboardCharts';
import RecentOrdersTable from './RecentOrdersTable';

export default function DashboardContent(props: any) {
  return (
    <div>
      <Title text="Dashboard" />
      <Typography sx={{ mb: 5, fontSize: 18, color: '#9e9e9e' }}>
        Welcome to the dashboard! Here you can see all the statistics of the pizzeria. The data refreshes automatically.
      </Typography>
      <DashboardStats
        user={props.user}
        role={props.role}
        currency={props.currency}
        orders={props.orders}
        users={props.users}
        pizzas={props.pizzas}
      />
      <DashboardCharts orders={props.orders} pizzas={props.pizzas} currency={props.currency} />
      <RecentOrdersTable orders={props.orders} currency={props.currency} />
    </div>
  );
}
