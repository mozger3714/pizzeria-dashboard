import { Fab } from '@mui/material';

export default function RoundButton({ onClick, icon, color }: any) {
  return (
    <Fab size="small" color={color || 'secondary'} onClick={onClick} sx={{ boxShadow: 'none', ml: 1 }}>
      {icon}
    </Fab>
  );
}
