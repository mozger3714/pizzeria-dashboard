import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';

export default function SaveSettingsDialog({ open, onClose, onSave, sectionName }: any) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Save {sectionName} settings?</DialogTitle>
      <DialogContent>Changes will be visible to all customers immediately.</DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onSave} variant="contained" color="secondary">
          Save changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
