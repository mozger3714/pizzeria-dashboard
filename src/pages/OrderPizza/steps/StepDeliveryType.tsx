import { Paper, Typography, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import BigButton from '../../../components/buttons/BigButton';

export default function StepDeliveryType({ order, setOrder, onNext }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 8</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Delivery or pickup?
      </Typography>
      <RadioGroup value={order.deliveryType || ''} onChange={(e) => setOrder({ ...order, deliveryType: e.target.value })}>
        <FormControlLabel value="delivery" control={<Radio />} label="Delivery to my address" />
        <FormControlLabel value="pickup" control={<Radio />} label="I will pick it up myself" />
      </RadioGroup>
      <BigButton onClick={onNext}>Continue</BigButton>
    </Paper>
  );
}
