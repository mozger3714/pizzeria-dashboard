import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function DeleteCustomerDialog({ open, onClose, onDelete, customer }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete customer</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete customer {customer?.firstName} {customer?.lastName}?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>CANCEL</Button>
        <Button onClick={onDelete} color="error" variant="outlined">
          DELETE
        </Button>
      </DialogActions>
    </Dialog>
  );
}
