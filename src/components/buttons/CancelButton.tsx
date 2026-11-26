import { Button } from 'react-bootstrap';

export default function CancelButton({ onClick, label }: any) {
  return (
    <Button variant="secondary" onClick={onClick} style={{ marginRight: 10 }}>
      {label || 'Cancel'}
    </Button>
  );
}
