import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, Select, MenuItem } from '@mui/material';
import OrangeButton from '../../../components/buttons/OrangeButton';
import SecondaryButton from '../../../components/buttons/SecondaryButton';
import Loader from '../../../components/Loader';

export default function StepPizza({ order, setOrder, onNext, reset, apiUrl }: any) {
  const [pizzas, setPizzas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(apiUrl + '/pizzas').then((res) => {
      setPizzas(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader />;

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 3</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Which pizza would you like?
      </Typography>
      <Select value={order.pizzaId || ''} onChange={(e) => setOrder({ ...order, pizzaId: e.target.value })} displayEmpty sx={{ width: 200 }}>
        <MenuItem value="">-- select pizza --</MenuItem>
        {pizzas.map((p) => (
          <MenuItem key={p.id} value={p.id}>
            {p.name}
          </MenuItem>
        ))}
      </Select>
      <div style={{ marginTop: 40, display: 'flex', gap: 16 }}>
        <SecondaryButton onClick={reset}>Start over</SecondaryButton>
        <OrangeButton onClick={onNext}>Next step</OrangeButton>
      </div>
    </Paper>
  );
}
