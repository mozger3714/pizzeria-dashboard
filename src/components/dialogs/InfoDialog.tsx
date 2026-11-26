import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';

export default function InfoDialog({ open, onClose, title, message }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{message}</DialogContent>
      <DialogActions>
        <Button onClick={onClose}>OK</Button>
      </DialogActions>
    </Dialog>
  );
}
