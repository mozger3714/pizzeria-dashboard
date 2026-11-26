import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';

export default function RestockDialog({ open, onClose, ingredient, onDone, apiUrl }: any) {
  const [amount, setAmount] = useState('');

  const restock = async () => {
    const newStock = ingredient.stock + amount;
    await axios.patch(apiUrl + '/ingredients/' + ingredient.id, { stock: newStock, lastRestockedAt: new Date().toISOString() });
    setAmount('');
    onDone();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Restock {ingredient?.name}</DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 2 }}>Current stock: {ingredient?.stock}</Typography>
        <TextField label="How much did you buy?" value={amount} onChange={(e) => setAmount(e.target.value)} autoFocus fullWidth />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={restock} variant="contained" color="success">
          Restock
        </Button>
      </DialogActions>
    </Dialog>
  );
}
