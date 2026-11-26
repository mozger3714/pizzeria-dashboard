import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import StatusLabel from '../StatusLabel';

export default function ViewOrderDialog({ open, onClose, order }: any) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Order details</DialogTitle>
      <DialogContent>
        <p>
          <b>Order ID:</b> {order?.id}
        </p>
        <p>
          <b>Customer ID:</b> {order?.userId}
        </p>
        <p>
          <b>Status:</b> <StatusLabel status={order?.status} />
        </p>
        <p>
          <b>Created:</b> {order?.createdAt}
        </p>
        <h5>Items</h5>
        <DialogContentText>
          {order?.items?.map((item: any, i: number) => (
            <div key={i}>
              {item.quantity} x {item.pizzaName} ({item.size}) - toppings: {item.toppingIds?.join(', ') || 'none'} - ${item.lineTotal}
            </div>
          ))}
        </DialogContentText>
        <p>
          <b>Address:</b> {JSON.stringify(order?.address)}
        </p>
        <p>
          <b>Notes:</b> {order?.notes}
        </p>
        <p>
          <b>Total:</b> {order?.total}
        </p>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
