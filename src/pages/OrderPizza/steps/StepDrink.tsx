import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, Select, MenuItem } from '@mui/material';
import NextButton from '../../../components/buttons/NextButton';
import Loader from '../../../components/Loader';

export default function StepDrink({ order, setOrder, onNext, apiUrl }: any) {
  const [drinks, setDrinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(apiUrl + '/drinks').then((res) => {
      setDrinks(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader />;

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 7</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Would you like something to drink?
      </Typography>
      <Select value={order.drinkId || ''} onChange={(e) => setOrder({ ...order, drinkId: e.target.value })} displayEmpty fullWidth>
        <MenuItem value="">No drink, thanks</MenuItem>
        {drinks.map((d) => (
          <MenuItem key={d.id} value={d.id}>
            {d.name}
          </MenuItem>
        ))}
      </Select>
      <NextButton onClick={onNext} />
    </Paper>
  );
}
