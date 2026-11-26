import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, Select, MenuItem } from '@mui/material';
import PrimaryButton from '../../../components/buttons/PrimaryButton';
import Loader from '../../../components/Loader';

export default function StepTopping({ order, setOrder, goTo, apiUrl }: any) {
  const [toppings, setToppings] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(apiUrl + '/toppings').then((res) => {
      setToppings(res.data);
      setLoading(false);
    });
  }, []);

  const add = () => {
    if (selected !== 0) {
      setOrder({ ...order, toppings: [...order.toppings, selected] });
      goTo(6);
    } else {
      goTo(7);
    }
  };

  if (loading) return <Loader />;

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 5</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Add a topping
      </Typography>
      <Select value={selected} onChange={(e) => setSelected(e.target.value)} fullWidth>
        <MenuItem value={0}>No topping</MenuItem>
        {toppings.map((t) => (
          <MenuItem key={t.id} value={t.id}>
            {t.name}
          </MenuItem>
        ))}
      </Select>
      <div style={{ marginTop: 40 }}>
        <PrimaryButton onClick={add}>Add topping</PrimaryButton>
      </div>
    </Paper>
  );
}
