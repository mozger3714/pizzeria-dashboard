import { IconButton } from '@mui/material';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

export default function DeleteButton({ onClick }: any) {
  return (
    <IconButton onClick={onClick} style={{ color: 'red', border: '1px solid red', borderRadius: 0, marginLeft: 4 }}>
      <DeleteForeverIcon fontSize="small" />
    </IconButton>
  );
}
