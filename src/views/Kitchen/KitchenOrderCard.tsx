import moment from 'moment';
import { Card, CardContent, Typography } from '@mui/material';
import OrangeButton from '../../components/buttons/OrangeButton';
import DangerButton from '../../components/buttons/DangerButton';
import GreenButton from '../../components/buttons/GreenButton';
import PrimaryButton from '../../components/buttons/PrimaryButton';

export default function KitchenOrderCard({ order, changeStatus }: any) {
  return (
    <Card sx={{ mb: 3, borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6">Order #{order.id}</Typography>
        <Typography variant="caption" sx={{ color: '#999' }}>
          {moment(order.createdAt).fromNow()}
        </Typography>
        <ul style={{ paddingLeft: 18, marginTop: 12 }}>
          {order.items.map((item: any, i: number) => (
            <li key={i}>
              {item.quantity}x {item.pizzaName} ({item.size}) {item.toppingIds?.length > 0 && '+ ' + item.toppingIds.join(',')}
            </li>
          ))}
        </ul>
        {order.notes && (
          <div style={{ background: '#fff8e1', padding: 8, marginBottom: 12 }}>
            <b>Notes:</b> <span dangerouslySetInnerHTML={{ __html: order.notes }} />
          </div>
        )}
        {order.status === 0 && <OrangeButton onClick={() => changeStatus(order)}>Start preparing</OrangeButton>}
        {order.status === 1 && <DangerButton onClick={() => changeStatus(order)}>Put in the oven</DangerButton>}
        {order.status === 2 && <GreenButton onClick={() => changeStatus(order)}>Mark as ready</GreenButton>}
        {order.status === 3 && <PrimaryButton onClick={() => changeStatus(order)}>Hand over</PrimaryButton>}
      </CardContent>
    </Card>
  );
}
