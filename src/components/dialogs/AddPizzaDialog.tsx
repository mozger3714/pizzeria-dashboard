import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, FormControlLabel, Checkbox } from '@mui/material';
import { useFormik } from 'formik';
import * as yup from 'yup';
import axios from 'axios';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  price: yup.number().typeError('Price must be a number').positive().required('Price is required'),
  category: yup.string().required(),
  description: yup.string().min(10, 'Description is too short'),
});

export default function AddPizzaDialog({ open, onClose, onSaved, apiUrl }: any) {
  const formik = useFormik({
    initialValues: { name: '', price: '', category: 'classic', description: '', available: true },
    validationSchema: schema,
    onSubmit: async (values) => {
      await axios.post(apiUrl + '/pizzas', {
        ...values,
        price: Number(values.price),
        emoji: '🍕',
        createdAt: new Date().toISOString(),
      });
      formik.resetForm();
      onSaved();
    },
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add new pizza</DialogTitle>
      <DialogContent>
        <TextField
          margin="normal"
          fullWidth
          label="Name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          error={!!formik.errors.name}
          helperText={formik.errors.name}
        />
        <TextField
          margin="normal"
          fullWidth
          label="Price"
          name="price"
          value={formik.values.price}
          onChange={formik.handleChange}
          error={!!formik.errors.price}
          helperText={formik.errors.price}
        />
        <TextField select margin="normal" fullWidth label="Category" name="category" value={formik.values.category} onChange={formik.handleChange}>
          {['classic', 'premium', 'vegetarian', 'vegan', 'spicy', 'meat'].map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          margin="normal"
          fullWidth
          multiline
          rows={3}
          label="Description"
          name="description"
          value={formik.values.description}
          onChange={formik.handleChange}
          error={!!formik.errors.description}
          helperText={formik.errors.description}
        />
        <FormControlLabel
          control={<Checkbox name="available" checked={formik.values.available} onChange={formik.handleChange} />}
          label="Available"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={() => formik.handleSubmit()} variant="contained">
          Add pizza
        </Button>
      </DialogActions>
    </Dialog>
  );
}
