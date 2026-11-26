import { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Grid, Select, MenuItem } from '@mui/material';
import axios from 'axios';

export default function EditEmployeeDialog({ open, onClose, employee, reload, apiUrl }: any) {
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    setForm(employee || {});
  }, [employee]);

  const save = async () => {
    try {
      await axios.put(apiUrl + '/staff/' + employee.id, form);
      reload();
      onClose();
    } catch (e) {
      alert('Error!');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Edit employee data</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={6}>
            <TextField label="Name" fullWidth value={form.firstName || ''} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Surname" fullWidth value={form.lastName || ''} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
          </Grid>
          <Grid item xs={6}>
            <Select fullWidth value={form.position || ''} onChange={(e) => setForm({ ...form, position: e.target.value })}>
              {['General Manager', 'Manager', 'Pizzaiolo', 'Kitchen helper', 'Cashier', 'Courier', 'Dishwasher', 'Waiter'].map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item xs={6}>
            <TextField label="Monthly salary" type="number" fullWidth value={form.salary || ''} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Email address" fullWidth value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={save} variant="contained" color="secondary">
          Update
        </Button>
        <Button onClick={onClose} color="inherit">
          Discard
        </Button>
      </DialogActions>
    </Dialog>
  );
}
