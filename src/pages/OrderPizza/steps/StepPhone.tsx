import { Paper, Typography, TextField } from '@mui/material';
import NextButton from '../../../components/buttons/NextButton';

export default function StepPhone({ order, setOrder, onNext }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 10 of 12</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Your phone number
      </Typography>
      <TextField
        label="Phone"
        placeholder="+1 (555) 000-0000"
        fullWidth
        value={order.phone || ''}
        onChange={(e) => setOrder({ ...order, phone: e.target.value })}
      />
      <NextButton onClick={onNext} text="Go on" />
    </Paper>
  );
}
