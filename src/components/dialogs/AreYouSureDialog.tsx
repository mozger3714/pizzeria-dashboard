import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

export default function AreYouSureDialog({ open, onClose, onYes }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Are you sure?</DialogTitle>
      <DialogContent>
        <Typography>Do you really want to place this order?</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="outlined" color="error">
          NO
        </Button>
        <Button onClick={onYes} variant="contained" color="success">
          YES
        </Button>
      </DialogActions>
    </Dialog>
  );
}
