import { Paper, Typography } from '@mui/material';
import GreenButton from '../../../components/buttons/GreenButton';
import DangerButton from '../../../components/buttons/DangerButton';

export default function StepAnotherTopping({ goTo }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6, textAlign: 'center' }}>
      <Typography variant="overline">Step 5</Typography>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Do you want to add another topping?
      </Typography>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
        <GreenButton onClick={() => goTo(5)}>YES</GreenButton>
        <DangerButton onClick={() => goTo(7)}>NO</DangerButton>
      </div>
    </Paper>
  );
}
