import { Grid } from '@mui/material';
import PizzaCard from '../../components/cards/PizzaCard';
import EmptyState from '../../components/EmptyState';

export default function MenuGrid({ pizzas, currency }: any) {
  if (pizzas.length === 0) return <EmptyState text="No pizzas found" />;

  return (
    <Grid container spacing={5}>
      {pizzas.map((pizza: any) => (
        <Grid item xs={12} sm={6} md={4} key={pizza.id}>
          <PizzaCard pizza={pizza} currency={currency} />
        </Grid>
      ))}
    </Grid>
  );
}
