import { Paper, Typography } from '@mui/material';
import BigButton from '../../../components/buttons/BigButton';

export default function StepWelcome({ onNext }: any) {
  return (
    <Paper className="step-container" sx={{ p: 6, textAlign: 'center' }}>
      <div style={{ fontSize: 80 }}>🍕</div>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Welcome to PizzaDash online ordering!
      </Typography>
      <Typography sx={{ color: '#999' }}>Ordering takes only a few simple steps. Click START to begin.</Typography>
      <BigButton onClick={onNext}>START</BigButton>
    </Paper>
  );
}
