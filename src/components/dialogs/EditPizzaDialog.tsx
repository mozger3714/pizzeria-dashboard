import { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControlLabel, Switch } from '@mui/material';
import axios from 'axios';
import SaveButton from '../buttons/SaveButton';
import CancelButton from '../buttons/CancelButton';

export default function EditPizzaDialog({ open, onClose, pizza, onSaved, apiUrl }: any) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<any>('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    if (pizza) {
      setName(pizza.name);
      setPrice(pizza.price);
      setDescription(pizza.description);
      setCategory(pizza.category);
      setAvailable(pizza.available);
    }
  }, [pizza]);

  const save = () => {
    axios.put(apiUrl + '/pizzas/' + pizza.id, { ...pizza, name, price, description, category, available }).then(() => {
      onSaved();
    });
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit pizza "{pizza?.name}"</DialogTitle>
      <DialogContent>
        <TextField label="Cost ($)" value={price} onChange={(e) => setPrice(e.target.value)} fullWidth sx={{ mt: 2 }} />
        <TextField label="Pizza name" value={name} onChange={(e) => setName(e.target.value)} fullWidth sx={{ mt: 2 }} />
        <TextField label="Type" value={category} onChange={(e) => setCategory(e.target.value)} fullWidth sx={{ mt: 2 }} />
        <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline fullWidth sx={{ mt: 2 }} />
        <FormControlLabel control={<Switch checked={available} onChange={(e) => setAvailable(e.target.checked)} />} label="Is available?" />
      </DialogContent>
      <DialogActions>
        <SaveButton onClick={save} label="Save changes" />
        <CancelButton onClick={onClose} />
      </DialogActions>
    </Dialog>
  );
}
