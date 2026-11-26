import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function DeleteOrderDialog({ open, onClose, onConfirm, order }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete order</DialogTitle>
      <DialogContent>
        <DialogContentText>Are you sure you want to delete order #{order?.id}?</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
