import { Backdrop, CircularProgress, Typography } from '@mui/material';

export default function Loader() {
  return (
    <Backdrop open={true} sx={{ zIndex: 99999, color: '#fff', flexDirection: 'column' }}>
      <CircularProgress color="inherit" size={80} />
      <Typography sx={{ mt: 2 }}>Loading, please wait...</Typography>
    </Backdrop>
  );
}
