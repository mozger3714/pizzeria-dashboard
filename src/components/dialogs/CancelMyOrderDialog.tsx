import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';

export default function CancelMyOrderDialog(props: any) {
  return (
    <Dialog open={props.show} onClose={props.onHide} fullWidth>
      <DialogTitle style={{ fontWeight: 'bold' }}>Do you want to cancel your order?</DialogTitle>
      <DialogContent>
        <p>
          Your order <b>{props.order?.id}</b> will be cancelled. Refunds can take up to 14 business days.
        </p>
      </DialogContent>
      <DialogActions>
        <Button onClick={props.onHide}>Back</Button>
        <Button onClick={props.onOk} variant="contained" color="primary">
          Cancel order
        </Button>
      </DialogActions>
    </Dialog>
  );
}
