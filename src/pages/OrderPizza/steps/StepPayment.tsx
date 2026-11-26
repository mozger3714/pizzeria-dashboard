import { Paper, Typography, RadioGroup, FormControlLabel, Radio, TextField } from '@mui/material';
import BigButton from '../../../components/buttons/BigButton';

export default function StepPayment({ order, setOrder, onNext }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 13 of 12</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        How would you like to pay?
      </Typography>
      <RadioGroup value={order.paymentMethod || ''} onChange={(e) => setOrder({ ...order, paymentMethod: e.target.value })}>
        <FormControlLabel value="cash" control={<Radio />} label="Cash on delivery" />
        <FormControlLabel value="card" control={<Radio />} label="Credit card" />
        <FormControlLabel value="online" control={<Radio />} label="Online payment" />
      </RadioGroup>
      {order.paymentMethod === 'card' && (
        <>
          <TextField label="Card number" fullWidth sx={{ mt: 2 }} value={order.cardNumber || ''} onChange={(e) => setOrder({ ...order, cardNumber: e.target.value })} />
          <TextField label="CVV" sx={{ mt: 2 }} value={order.cvv || ''} onChange={(e) => setOrder({ ...order, cvv: e.target.value })} />
        </>
      )}
      <BigButton onClick={onNext}>Go to summary</BigButton>
    </Paper>
  );
}
