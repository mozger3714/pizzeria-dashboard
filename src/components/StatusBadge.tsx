import { Chip } from '@mui/material';

export default function StatusBadge({ status }: any) {
  let label = 'Unknown';
  let color: any = 'default';
  if (status === 0) {
    label = 'NEW';
    color = 'info';
  } else if (status === 1) {
    label = 'IN PROGRESS';
    color = 'warning';
  } else if (status === 2) {
    label = 'IN OVEN';
    color = 'error';
  } else if (status === 3) {
    label = 'DONE';
    color = 'success';
  } else if (status === 4) {
    label = 'DELIVERED';
  } else if (status === 5) {
    label = 'CANCELED';
  }
  return <Chip label={label} color={color} size="small" />;
}
