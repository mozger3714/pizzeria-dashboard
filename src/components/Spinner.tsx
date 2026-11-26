import { Spinner as BsSpinner } from 'react-bootstrap';

export default function Spinner() {
  return (
    <div style={{ textAlign: 'center', padding: 100 }}>
      <BsSpinner animation="border" variant="danger" />
      <p>Loading...</p>
    </div>
  );
}
