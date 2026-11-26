import { Paper, Typography, TextField } from '@mui/material';
import OrangeButton from '../../../components/buttons/OrangeButton';

export default function StepDeliveryTime({ order, setOrder, onNext }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6 }}>
      <Typography variant="overline">Step 12 of 12</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        When?
      </Typography>
      <TextField
        label="Preferred delivery time (HH:MM, 24h format, must be within our opening hours)"
        sx={{ width: 260 }}
        value={order.deliveryTime || ''}
        onChange={(e) => setOrder({ ...order, deliveryTime: e.target.value })}
      />
      <Typography variant="h4" sx={{ mt: 5, mb: 4 }}>
        Anything else we should know?
      </Typography>
      <TextField
        label="Notes for the kitchen / courier"
        helperText="Tip: you can use HTML, e.g. <b>bold</b> to make it more visible for our staff!"
        fullWidth
        multiline
        rows={4}
        value={order.notes || ''}
        onChange={(e) => setOrder({ ...order, notes: e.target.value })}
      />
      <div style={{ marginTop: 40, textAlign: 'center' }}>
        <OrangeButton onClick={onNext} fullWidth>
          Next
        </OrangeButton>
      </div>
    </Paper>
  );
}
