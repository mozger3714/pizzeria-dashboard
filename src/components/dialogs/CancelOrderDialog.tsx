import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function CancelOrderDialog({ open, handleClose, handleConfirm, orderId }: any) {
  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Cancel order?</DialogTitle>
      <DialogContent>
        <DialogContentText>Order {orderId} will be cancelled. The customer will NOT be notified.</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit">
          No
        </Button>
        <Button onClick={handleConfirm} color="warning" variant="contained">
          Yes, cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
}
