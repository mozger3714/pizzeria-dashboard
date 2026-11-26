import { useState } from 'react';
import { toast } from 'react-toastify';
import { Container, Grid, TextField, Paper, Typography, FormControlLabel, Checkbox } from '@mui/material';
import Layout from '../layout/Layout';
import Title from '../components/Title';
import DangerButton from '../components/buttons/DangerButton';
import DeleteAccountDialog from '../components/dialogs/DeleteAccountDialog';
import { updateUser } from '../services/userService';

export default function ProfileScreen(props: any) {
  const user = JSON.parse(localStorage.getItem('user'));
  const [form, setForm] = useState<any>({
    firstName: user?.firstName,
    lastName: user?.lastName,
    email: user?.email,
    phone: user?.phone,
    street: user?.address?.street,
    houseNumber: user?.address?.houseNumber,
    city: user?.address?.city,
    postalCode: user?.address?.postalCode,
    marketingConsent: user?.marketingConsent,
  });
  const [deleteOpen, setDeleteOpen] = useState(false);

  // auto-save, no need for a save button!
  const onChange = (field: string, value: any) => {
    setForm({ ...form, [field]: value });
    updateUser(user.id, { [field]: value }).then(() => {
      localStorage.setItem('user', JSON.stringify({ ...user, [field]: value }));
      toast.success('Saved!');
    });
  };

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Container maxWidth="sm">
        <Title text="My profile" />
        <Paper sx={{ p: 5, mb: 5, background: 'linear-gradient(135deg, #7b1fa2, #e91e63)', color: '#fff', borderRadius: 6 }}>
          <Typography variant="h6">Loyalty points</Typography>
          <Typography variant="h2" sx={{ fontWeight: 900 }}>
            {user?.loyaltyPoints}
          </Typography>
          <Typography>Collect 5000 points to get a free pizza!</Typography>
        </Paper>

        <Paper sx={{ p: 5, mb: 5 }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Personal data
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField label="First name" fullWidth value={form.firstName || ''} onChange={(e) => onChange('firstName', e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Last name" fullWidth value={form.lastName || ''} onChange={(e) => onChange('lastName', e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="E-mail" fullWidth value={form.email || ''} onChange={(e) => onChange('email', e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Phone number" fullWidth value={form.phone || ''} onChange={(e) => onChange('phone', e.target.value)} />
            </Grid>
          </Grid>
        </Paper>

        <Paper sx={{ p: 5, mb: 5 }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Delivery address
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField label="Street" fullWidth value={form.street || ''} onChange={(e) => onChange('street', e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="House number" fullWidth value={form.houseNumber || ''} onChange={(e) => onChange('houseNumber', e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="City" fullWidth value={form.city || ''} onChange={(e) => onChange('city', e.target.value)} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Postal code" fullWidth value={form.postalCode || ''} onChange={(e) => onChange('postalCode', e.target.value)} />
            </Grid>
          </Grid>
        </Paper>

        <Paper sx={{ p: 5, mb: 5 }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Security
          </Typography>
          <TextField label="Your current password" fullWidth disabled value={user?.password || ''} />
          <FormControlLabel
            sx={{ mt: 2 }}
            control={<Checkbox checked={!!form.marketingConsent} onChange={(e) => onChange('marketingConsent', e.target.checked)} />}
            label="I agree to receive marketing e-mails, SMS, push notifications and phone calls from PizzaDash and its partners"
          />
        </Paper>

        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <DangerButton onClick={() => setDeleteOpen(true)}>Delete my account</DangerButton>
        </div>
      </Container>
      <DeleteAccountDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          alert('Not implemented. Please send us an e-mail.');
          setDeleteOpen(false);
        }}
      />
    </Layout>
  );
}
