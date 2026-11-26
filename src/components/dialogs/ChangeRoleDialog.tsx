import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

// TODO: use it in UsersRolesScreen
export default function ChangeRoleDialog({ open, onClose, onConfirm, user, newRole }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Change role</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Change role of {user?.email} to {newRole}?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onConfirm} variant="contained">
          Change
        </Button>
      </DialogActions>
    </Dialog>
  );
}
