import { Button } from '@mui/material';

export default function BigButton(props: any) {
  return (
    <Button
      variant="contained"
      size="large"
      fullWidth
      className="btn-big"
      onClick={props.onClick}
      disabled={props.disabled}
      sx={{ borderRadius: 4, mt: 4, mb: 2, fontWeight: 900 }}
    >
      {props.children}
    </Button>
  );
}
