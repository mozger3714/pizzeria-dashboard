import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import NextButton from '../../../components/buttons/NextButton';
import Loader from '../../../components/Loader';

export default function StepSauce({ order, setOrder, onNext, apiUrl }: any) {
  const [sauces, setSauces] = useState<any[]>([]);
  const [cheeses, setCheeses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(apiUrl + '/sauces').then((res) => {
      setSauces(res.data);
      axios.get(apiUrl + '/cheeses').then((res2) => {
        setCheeses(res2.data);
        setLoading(false);
      });
    });
  }, []);

  if (loading) return <Loader />;

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 4</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Pick a sauce
      </Typography>
      <RadioGroup value={order.sauceId || ''} onChange={(e) => setOrder({ ...order, sauceId: e.target.value })}>
        {sauces.map((s) => (
          <FormControlLabel key={s.id} value={s.id} control={<Radio />} label={s.name} />
        ))}
      </RadioGroup>
      <Typography variant="h4" sx={{ mt: 4, mb: 4 }}>
        What about cheese?
      </Typography>
      <RadioGroup value={order.cheeseId || ''} onChange={(e) => setOrder({ ...order, cheeseId: e.target.value })}>
        {cheeses.map((c) => (
          <FormControlLabel key={c.id} value={c.id} control={<Radio />} label={c.name} />
        ))}
      </RadioGroup>
      <NextButton onClick={onNext} text="Proceed" />
    </Paper>
  );
}
