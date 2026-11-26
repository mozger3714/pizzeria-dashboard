import { Paper, Typography, TextField } from '@mui/material';
import NextButton from '../../../components/buttons/NextButton';

export default function StepName({ order, setOrder, onNext }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 9 of 12</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        What is your name?
      </Typography>
      <TextField label="First name" fullWidth value={order.firstName || ''} onChange={(e) => setOrder({ ...order, firstName: e.target.value })} />
      <TextField
        label="Last name"
        fullWidth
        sx={{ mt: 3 }}
        value={order.lastName || ''}
        onChange={(e) => setOrder({ ...order, lastName: e.target.value })}
      />
      <NextButton onClick={onNext} />
    </Paper>
  );
}
