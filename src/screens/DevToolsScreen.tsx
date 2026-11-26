import { useState } from 'react';
import { Paper, Typography, Button, Switch, FormControlLabel } from '@mui/material';
import { FaBug } from 'react-icons/fa';
import Layout from '../layout/Layout';
import Heading from '../components/Heading';
import { API_URL, VERSION } from '../config';

export default function DevToolsScreen(props: any) {
  const [flags, setFlags] = useState<any>(JSON.parse(localStorage.getItem('featureFlags') || '{"newCheckout":false,"betaDashboard":false}'));

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Heading>
        <FaBug /> Developer tools
      </Heading>

      <Paper sx={{ p: 4, mb: 4 }}>
        <Typography variant="h6">Environment</Typography>
        <Typography>API: {API_URL}</Typography>
        <Typography>Mode: {import.meta.env.MODE}</Typography>
        <Typography>Version: {VERSION}</Typography>
      </Paper>

      <Paper sx={{ p: 4, mb: 4 }}>
        <Typography variant="h6">Current user</Typography>
        <pre style={{ fontSize: 12 }}>{JSON.stringify(props.user, null, 2)}</pre>
        <Button
          color="error"
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
        >
          Clear local storage
        </Button>
      </Paper>

      <Paper sx={{ p: 4, mb: 4 }}>
        <Typography variant="h6">Feature flags</Typography>
        {Object.keys(flags).map((f) => (
          <FormControlLabel
            key={f}
            control={
              <Switch
                checked={flags[f]}
                onChange={(e) => {
                  const nf = { ...flags, [f]: e.target.checked };
                  setFlags(nf);
                  localStorage.setItem('featureFlags', JSON.stringify(nf));
                }}
              />
            }
            label={f}
          />
        ))}
      </Paper>
    </Layout>
  );
}
