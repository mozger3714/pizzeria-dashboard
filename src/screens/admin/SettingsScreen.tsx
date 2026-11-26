import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, TextField, Grid, Switch, FormControlLabel } from '@mui/material';
import { useSnackbar } from 'notistack';
import Layout from '../../layout/Layout';
import Title from '../../components/Title';
import SaveButton from '../../components/buttons/SaveButton';
import DangerButton from '../../components/buttons/DangerButton';
import SaveSettingsDialog from '../../components/dialogs/SaveSettingsDialog';
import ResetSettingsDialog from '../../components/dialogs/ResetSettingsDialog';
import Loader from '../../components/Loader';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export default function SettingsScreen(props: any) {
  const [settings, setSettings] = useState<any>(null);
  const [saveSection, setSaveSection] = useState<string>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    axios.get(props.apiUrl + '/settings').then((res) => setSettings(res.data));
  }, []);

  const updateGeneral = (field: string, value: any) => {
    setSettings({ ...settings, [field]: value });
  };

  const saveSettings = () => {
    const data = {
      ...settings,
      deliveryFee: parseFloat(settings.deliveryFee),
      minOrderValue: parseFloat(settings.minOrderValue),
      taxRate: parseFloat(settings.taxRate),
    };
    axios.put(props.apiUrl + '/settings', data).then(() => {
      enqueueSnackbar('Settings saved', { variant: 'success' });
      setSaveSection(null);
    });
  };

  if (!settings) return <Loader />;

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Title text="Settings" />

      <Paper sx={{ p: 5, mb: 5 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          General
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField label="Pizzeria name" fullWidth value={settings.pizzeriaName} onChange={(e) => updateGeneral('pizzeriaName', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Phone" fullWidth value={settings.phone} onChange={(e) => updateGeneral('phone', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="E-mail" fullWidth value={settings.email} onChange={(e) => updateGeneral('email', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Address" fullWidth value={settings.address} onChange={(e) => updateGeneral('address', e.target.value)} />
          </Grid>
        </Grid>
        <FormControlLabel
          sx={{ mt: 2 }}
          control={<Switch checked={settings.maintenanceMode} onChange={(e) => updateGeneral('maintenanceMode', e.target.checked)} />}
          label="Maintenance mode"
        />
        <div style={{ marginTop: 24 }}>
          <SaveButton onClick={() => setSaveSection('general')} />
        </div>
      </Paper>

      <Paper sx={{ p: 5, mb: 5 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Delivery & prices
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <TextField label="Delivery fee" fullWidth value={settings.deliveryFee} onChange={(e) => setSettings({ ...settings, deliveryFee: e.target.value })} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Minimum order value" fullWidth value={settings.minOrderValue} onChange={(e) => setSettings({ ...settings, minOrderValue: e.target.value })} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Tax rate" fullWidth value={settings.taxRate} onChange={(e) => setSettings({ ...settings, taxRate: e.target.value })} />
          </Grid>
        </Grid>
        <div style={{ marginTop: 24 }}>
          <SaveButton onClick={() => setSaveSection('delivery')} />
        </div>
      </Paper>

      <Paper sx={{ p: 5, mb: 5 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Opening hours
        </Typography>
        {DAYS.map((day) => (
          <Grid container spacing={3} key={day} sx={{ mb: 2 }}>
            <Grid item xs={12} md={2}>
              <Typography sx={{ textTransform: 'capitalize', pt: 2 }}>{day}</Typography>
            </Grid>
            <Grid item xs={12} md={5}>
              <TextField
                label="Opens at"
                fullWidth
                value={settings.openingHours[day].open}
                onChange={(e) =>
                  setSettings({ ...settings, openingHours: { ...settings.openingHours, [day]: { ...settings.openingHours[day], open: e.target.value } } })
                }
              />
            </Grid>
            <Grid item xs={12} md={5}>
              <TextField
                label="Closes at"
                fullWidth
                value={settings.openingHours[day].close}
                onChange={(e) =>
                  setSettings({ ...settings, openingHours: { ...settings.openingHours, [day]: { ...settings.openingHours[day], close: e.target.value } } })
                }
              />
            </Grid>
          </Grid>
        ))}
        <div style={{ marginTop: 24 }}>
          <SaveButton onClick={() => setSaveSection('opening hours')} label="Save opening hours" />
        </div>
      </Paper>

      <Paper sx={{ p: 5, mb: 5, border: '2px dashed red' }}>
        <Typography variant="h5" sx={{ mb: 3, color: 'red' }}>
          Danger zone
        </Typography>
        <DangerButton onClick={() => setResetOpen(true)}>Reset all settings</DangerButton>
      </Paper>

      <SaveSettingsDialog open={!!saveSection} onClose={() => setSaveSection(null)} onSave={saveSettings} sectionName={saveSection} />
      <ResetSettingsDialog
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onOk={() => {
          alert('Reset is not implemented yet');
          setResetOpen(false);
        }}
      />
    </Layout>
  );
}
