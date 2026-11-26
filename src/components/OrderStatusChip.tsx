import { Chip } from '@mui/material';

const colors = ['#2196f3', '#ff9800', '#f44336', '#4caf50', '#9e9e9e', '#212121'];
const labels = ['New', 'Preparing', 'Baking', 'Ready', 'Delivered', 'Cancelled'];

export default function OrderStatusChip(props: any) {
  return (
    <Chip
      label={labels[props.status] || props.status}
      style={{ backgroundColor: colors[props.status] || '#eee', color: 'white', borderRadius: 4, fontSize: 10, height: 20, maxWidth: 70 }}
    />
  );
}
