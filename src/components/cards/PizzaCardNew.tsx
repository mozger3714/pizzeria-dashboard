import { Card, CardHeader, CardContent, Typography, Chip } from '@mui/material';

// new design of the pizza card - not used yet, waiting for approval from marketing
export default function PizzaCardNew({ pizza }: any) {
  return (
    <Card>
      <CardHeader title={pizza.name} subheader={pizza.category} />
      <CardContent>
        <Typography variant="body2">{pizza.description}</Typography>
        {pizza.allergens?.map((a: string) => (
          <Chip key={a} label={a} size="small" sx={{ mr: 0.5, mt: 1 }} />
        ))}
        <Typography variant="h6">${pizza.price.toFixed(2)}</Typography>
      </CardContent>
    </Card>
  );
}
