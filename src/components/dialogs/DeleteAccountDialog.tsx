import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function DeleteAccountDialog({ open, onClose, onConfirm }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete account</DialogTitle>
      <DialogContent>
        <DialogContentText>Are you sure you want to delete your account? All your loyalty points will be lost.</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onConfirm} color="error">
          Delete my account
        </Button>
      </DialogActions>
    </Dialog>
  );
}
