import { Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function BackButton({ onClick }: any) {
  return (
    <Button variant="text" startIcon={<ArrowBackIcon />} onClick={onClick} sx={{ color: 'grey.500', mt: 2 }}>
      go back
    </Button>
  );
}
