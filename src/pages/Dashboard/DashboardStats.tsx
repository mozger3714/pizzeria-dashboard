import { Grid } from '@mui/material';
import RevenueCard from '../../components/cards/RevenueCard';
import OrdersCountCard from '../../components/cards/OrdersCountCard';
import AvgOrderCard from '../../components/cards/AvgOrderCard';
import CustomersCard from '../../components/cards/CustomersCard';
import StatCard from '../../components/cards/StatCard';

export default function DashboardStats(props: any) {
  const cancelled = props.orders.filter((o: any) => o.status === 5).length;

  return (
    <Grid container spacing={5} sx={{ mb: 6 }}>
      <Grid item xs={12}>
        <RevenueCard orders={props.orders} currency={props.currency} />
      </Grid>
      <Grid item xs={12} md={6}>
        <OrdersCountCard orders={props.orders} />
      </Grid>
      <Grid item xs={12} md={6}>
        <AvgOrderCard orders={props.orders} currency={props.currency} />
      </Grid>
      <Grid item xs={12}>
        <CustomersCard users={props.users} />
      </Grid>
      <Grid item xs={12}>
        <StatCard title="Cancelled orders" value={cancelled} color="#000" />
      </Grid>
      <Grid item xs={12}>
        <StatCard title="Pizzas on the menu" value={props.pizzas.length} color="#d32f2f" />
      </Grid>
    </Grid>
  );
}
