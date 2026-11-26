export default function EmptyState({ text }: any) {
  return (
    <div style={{ padding: 60, textAlign: 'center', color: '#bbb', fontSize: 20 }}>
      <div style={{ fontSize: 64 }}>🍕</div>
      {text || 'Nothing here :('}
    </div>
  );
}
