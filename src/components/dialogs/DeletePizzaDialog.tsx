import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function DeletePizzaDialog({ open, onClose, onDelete, pizza }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete pizza</DialogTitle>
      <DialogContent>
        <DialogContentText>Are you sure you want to delete {pizza?.name} from the menu?</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onDelete} color="error">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
