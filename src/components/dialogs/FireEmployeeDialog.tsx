import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function FireEmployeeDialog({ open, close, fire, employee }: any) {
  return (
    <Dialog open={open} onClose={close}>
      <DialogTitle>Fire employee 🔥</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to fire {employee?.firstName} {employee?.lastName} ({employee?.position})?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={close}>Cancel</Button>
        <Button onClick={fire} color="error" variant="contained">
          Fire
        </Button>
      </DialogActions>
    </Dialog>
  );
}
