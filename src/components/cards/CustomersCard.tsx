export default function CustomersCard({ users }: any) {
  const customers = users.filter((u: any) => u.role === 'client');

  return (
    <div style={{ background: '#e3f2fd', padding: 36, boxShadow: '0 2px 4px #90caf9', fontFamily: 'Open Sans' }}>
      <h3 style={{ margin: 0, color: '#1565c0' }}>Customers</h3>
      <div style={{ fontSize: 56, fontWeight: 800, color: '#0d47a1' }}>{customers.length}</div>
      <small className="muted">registered customers</small>
    </div>
  );
}
