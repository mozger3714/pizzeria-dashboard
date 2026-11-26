import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import NextButton from '../../../components/buttons/NextButton';
import Loader from '../../../components/Loader';

export default function StepSize({ order, setOrder, onNext, apiUrl }: any) {
  const [sizes, setSizes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(apiUrl + '/sizes').then((res) => {
      setSizes(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader />;

  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 1</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        What size should your pizza be?
      </Typography>
      <RadioGroup value={order.sizeId || ''} onChange={(e) => setOrder({ ...order, sizeId: e.target.value })}>
        {sizes.map((s) => (
          <FormControlLabel key={s.id} value={s.id} control={<Radio />} label={s.name} />
        ))}
      </RadioGroup>
      <NextButton onClick={onNext} />
    </Paper>
  );
}
