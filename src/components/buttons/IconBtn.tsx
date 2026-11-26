import { IconButton } from '@mui/material';

// generic icon button (use this one!)
export default function IconBtn({ onClick, children, color }: any) {
  return (
    <IconButton onClick={onClick} sx={{ p: '12px', color: color || '#555' }}>
      {children}
    </IconButton>
  );
}
