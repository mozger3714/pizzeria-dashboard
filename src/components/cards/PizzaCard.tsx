import { Card, CardContent, CardActions, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function PizzaCard({ pizza, currency }: any) {
  const navigate = useNavigate();

  return (
    <Card sx={{ height: 300, borderRadius: 5, boxShadow: 4 }}>
      <div style={{ height: 110, background: '#ffe0b2', fontSize: 64, textAlign: 'center', lineHeight: '110px' }}>{pizza.emoji}</div>
      <CardContent>
        <Typography variant="h6" noWrap sx={{ width: 150 }}>
          {pizza.name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }}
        >
          {pizza.description}
        </Typography>
        <Typography variant="h5" sx={{ mt: 1, color: '#d32f2f' }}>
          {currency}
          {pizza.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained" onClick={() => navigate('/order')}>
          ORDER NOW
        </Button>
      </CardActions>
    </Card>
  );
}
