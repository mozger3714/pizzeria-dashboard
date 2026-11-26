import { Card, CardContent, Typography } from '@mui/material';

// generic stat card - TODO: migrate other cards to this one
export default function StatCard({ title, value, color }: any) {
  return (
    <Card sx={{ borderLeft: '6px solid ' + (color || '#999'), p: 2 }}>
      <CardContent>
        <Typography variant="overline">{title}</Typography>
        <Typography variant="h4">{value}</Typography>
      </CardContent>
    </Card>
  );
}
