import { Button } from '@mui/material';

const SecondaryButton = ({ onClick, children, title }: any) => {
  return (
    <Button variant="outlined" color="secondary" onClick={onClick} sx={{ borderRadius: '20px', px: 3, fontWeight: 700 }}>
      {children ?? title}
    </Button>
  );
};

export default SecondaryButton;
