import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import PrimaryButton from '../../../components/buttons/PrimaryButton';
import BackButton from '../../../components/buttons/BackButton';
import Loader from '../../../components/Loader';

export default function StepCrust({ order, setOrder, onNext, onBack, apiUrl }: any) {
  const [crusts, setCrusts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(apiUrl + '/crusts').then((res) => {
      setCrusts(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader />;

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 2</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Choose your crust
      </Typography>
      <FormControl fullWidth>
        <InputLabel>Crust</InputLabel>
        <Select value={order.crustId || ''} label="Crust" onChange={(e) => setOrder({ ...order, crustId: e.target.value })}>
          {crusts.map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.name} {c.extra > 0 ? '(+' + c.extra + ')' : ''}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <div style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between' }}>
        <BackButton onClick={onBack} />
        <PrimaryButton onClick={onNext}>Continue</PrimaryButton>
      </div>
    </Paper>
  );
}
