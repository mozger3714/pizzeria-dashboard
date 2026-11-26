import { Card } from 'react-bootstrap';

export default function AvgOrderCard({ orders }: any) {
  let sum = 0;
  for (let i = 0; i < orders.length; i++) {
    sum += orders[i].total;
  }
  const avg = sum / orders.length;

  return (
    <Card bg="warning" text="dark" style={{ height: '100%' }}>
      <Card.Header>Average order value</Card.Header>
      <Card.Body>
        <Card.Title style={{ fontSize: 40 }}>USD {avg.toFixed(5)}</Card.Title>
        <Card.Text>Based on all orders</Card.Text>
      </Card.Body>
    </Card>
  );
}
