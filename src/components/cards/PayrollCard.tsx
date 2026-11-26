import { Paper, Typography } from '@mui/material';

export default function PayrollCard({ staff, currency }: any) {
  const total = staff.filter((s: any) => s.active).reduce((sum: number, s: any) => sum + s.salary, 0);

  return (
    <Paper variant="outlined" sx={{ p: 4, borderColor: '#7b1fa2', borderWidth: 3, borderRadius: 3 }}>
      <Typography variant="h6" color="#7b1fa2">
        💰 Payroll this month
      </Typography>
      <Typography variant="h3">
        {total} {currency}
      </Typography>
      <Typography variant="body2">{staff.length} employees</Typography>
    </Paper>
  );
}
