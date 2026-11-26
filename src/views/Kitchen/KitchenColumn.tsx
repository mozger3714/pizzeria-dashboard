import KitchenOrderCard from './KitchenOrderCard';

export default function KitchenColumn({ title, color, orders, changeStatus }: any) {
  return (
    <div style={{ width: 380, minWidth: 380, background: '#eceff1', borderRadius: 12, padding: 24 }}>
      <h3 style={{ color, fontWeight: 900, marginBottom: 24 }}>
        {title} ({orders.length})
      </h3>
      {orders.map((order: any) => (
        <KitchenOrderCard key={order.id} order={order} changeStatus={changeStatus} />
      ))}
    </div>
  );
}
