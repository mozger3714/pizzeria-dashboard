import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

export default function AddButton({ onClick, label }: any) {
  return (
    <Button variant="contained" color="success" startIcon={<AddIcon />} onClick={onClick} sx={{ borderRadius: '24px', mb: 3, py: 1.5, px: 4 }}>
      {label}
    </Button>
  );
}
