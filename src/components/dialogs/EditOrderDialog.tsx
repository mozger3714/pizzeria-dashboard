import { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem } from '@mui/material';
import { updateOrder } from '../../services/orderService';

export default function EditOrderDialog({ open, onClose, order, onSaved }: any) {
  const [status, setStatus] = useState<any>(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (order) {
      setStatus(order.status);
      setNotes(order.notes);
    }
  }, [order]);

  const save = async () => {
    await updateOrder({ ...order, status: status, notes, updatedAt: new Date().toISOString() });
    onSaved();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Edit order #{order?.id}</DialogTitle>
      <DialogContent>
        <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} fullWidth sx={{ mt: 2 }}>
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>
        <TextField label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} fullWidth multiline rows={4} sx={{ mt: 3 }} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button onClick={save}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}
