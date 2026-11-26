import { Button } from '@mui/material';

export default function OrangeButton({ onClick, children, fullWidth }: any) {
  return (
    <Button
      onClick={onClick}
      fullWidth={fullWidth}
      sx={{ bgcolor: '#ff9800', color: '#fff', borderRadius: '12px', '&:hover': { bgcolor: '#f57c00' }, textTransform: 'none', fontSize: 15 }}
    >
      {children}
    </Button>
  );
}
