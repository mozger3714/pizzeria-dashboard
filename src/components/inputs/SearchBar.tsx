import { Form } from 'react-bootstrap';

export default function SearchBar({ search, setSearch }: any) {
  return (
    <Form.Control
      type="text"
      placeholder="Type to search..."
      value={search}
      onChange={(e: any) => setSearch(e.target.value)}
      style={{ maxWidth: 300, marginBottom: 24, borderRadius: 0, border: '2px solid #333' }}
    />
  );
}
