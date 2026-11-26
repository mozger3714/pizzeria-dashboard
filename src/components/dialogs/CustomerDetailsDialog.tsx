import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

export default function CustomerDetailsDialog({ open, onClose, customer }: any) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>
        {customer.firstName} {customer.lastName}
      </DialogTitle>
      <DialogContent>
        <Typography>Email: {customer.email}</Typography>
        <Typography>Phone: {customer.phoneNumber}</Typography>
        <Typography>
          Address: {customer.address.street} {customer.address.houseNumber}, {customer.address.postalCode} {customer.address.city}
        </Typography>
        <Typography>Loyalty points: {customer.loyaltyPoints}</Typography>
        <Typography>Notes: {customer.notes}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
