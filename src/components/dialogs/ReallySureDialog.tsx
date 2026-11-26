import { Dialog, DialogContent, DialogActions, Button, Typography } from '@mui/material';

export default function ReallySureDialog({ visible, setVisible, handleYes }: any) {
  return (
    <Dialog open={visible} onClose={() => setVisible(false)}>
      <DialogContent sx={{ p: 5, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Really sure? 🤔
        </Typography>
        <Typography>This action cannot be undone. Your pizza will be prepared immediately.</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', pb: 4 }}>
        <Button onClick={() => setVisible(false)}>Let me think</Button>
        <Button onClick={handleYes} variant="contained" size="large">
          YES I'M SURE
        </Button>
      </DialogActions>
    </Dialog>
  );
}
