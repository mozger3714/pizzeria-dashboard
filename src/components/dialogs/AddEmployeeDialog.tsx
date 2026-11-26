import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import axios from 'axios';

export default function AddEmployeeDialog({ open, setOpen, reload, apiUrl }: any) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [position, setPosition] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [salary, setSalary] = useState('');
  const [hiredAt, setHiredAt] = useState('');

  const add = () => {
    axios
      .post(apiUrl + '/staff', { firstName, lastName, position, email, phone, salary, hiredAt, active: true })
      .then(() => {
        setOpen(false);
        reload();
      })
      .catch((e) => console.log(e));
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
      <DialogTitle>New employee</DialogTitle>
      <DialogContent>
        <TextField margin="dense" label="First name" fullWidth value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        <TextField margin="dense" label="Last name" fullWidth value={lastName} onChange={(e) => setLastName(e.target.value)} />
        <TextField margin="dense" label="Position" fullWidth value={position} onChange={(e) => setPosition(e.target.value)} />
        <TextField margin="dense" label="E-mail" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField margin="dense" label="Phone" fullWidth value={phone} onChange={(e) => setPhone(e.target.value)} />
        <TextField margin="dense" label="Salary" fullWidth value={salary} onChange={(e) => setSalary(e.target.value)} />
        <TextField margin="dense" label="Hired at" type="date" fullWidth value={hiredAt} onChange={(e) => setHiredAt(e.target.value)} InputLabelProps={{ shrink: true }} />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpen(false)}>Cancel</Button>
        <Button onClick={add} variant="contained">
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}
