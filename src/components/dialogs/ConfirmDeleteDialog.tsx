import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';

export default function ConfirmDeleteDialog(props: any) {
  return (
    <Dialog open={props.isOpen} onClose={props.close} maxWidth="xs">
      <DialogTitle sx={{ bgcolor: '#b71c1c', color: '#fff' }}>
        <WarningIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
        Are you REALLY sure?
      </DialogTitle>
      <DialogContent sx={{ pt: '24px !important' }}>
        <Typography>This cannot be undone!</Typography>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={props.close} variant="outlined">
          No
        </Button>
        <Button onClick={props.confirm} sx={{ bgcolor: '#b71c1c', color: 'white', '&:hover': { bgcolor: '#7f0000' } }}>
          YES, DELETE
        </Button>
      </DialogActions>
    </Dialog>
  );
}
