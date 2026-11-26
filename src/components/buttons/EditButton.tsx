import { IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

export default function EditButton({ onClick }: any) {
  return (
    <IconButton color="primary" onClick={onClick}>
      <EditIcon />
    </IconButton>
  );
}
