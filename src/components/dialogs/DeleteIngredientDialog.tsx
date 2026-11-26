import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';

export default function DeleteIngredientDialog(props: any) {
  return (
    <Dialog open={props.opened} onClose={props.onCancel} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontSize: 26 }}>Remove ingredient</DialogTitle>
      <DialogContent>
        Do you want to remove <strong>{props.ingredient?.name}</strong> from the inventory?
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={props.onCancel} variant="text">
          Close
        </Button>
        <Button onClick={props.onSubmit} variant="contained" color="error" sx={{ borderRadius: 0 }}>
          Remove
        </Button>
      </DialogActions>
    </Dialog>
  );
}
