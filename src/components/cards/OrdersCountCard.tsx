import { Card, CardContent, Typography } from '@mui/material';
import dayjs from 'dayjs';

export default function OrdersCountCard(props: any) {
  const todayOrders = props.orders.filter((o: any) => dayjs(o.createdAt).isSame(dayjs(), 'day'));

  return (
    <Card elevation={8} sx={{ borderRadius: '2px', height: '100%' }}>
      <CardContent sx={{ p: 5 }}>
        <Typography color="text.secondary" gutterBottom>
          Orders
        </Typography>
        <Typography variant="h2" component="div">
          {props.orders.length}
        </Typography>
        <Typography sx={{ mt: 2 }} color="text.secondary">
          {todayOrders.length} orders today
        </Typography>
      </CardContent>
    </Card>
  );
}
