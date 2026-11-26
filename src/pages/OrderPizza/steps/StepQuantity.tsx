import { Paper, Typography, TextField } from '@mui/material';
import NextButton from '../../../components/buttons/NextButton';

export default function StepQuantity({ order, setOrder, onNext }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 6</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        How many pizzas?
      </Typography>
      <TextField type="number" label="Quantity" value={order.quantity} onChange={(e) => setOrder({ ...order, quantity: e.target.value })} />
      <NextButton onClick={onNext} />
    </Paper>
  );
}
