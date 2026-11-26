import { Button } from '@mui/material';

export default function PrimaryButton(props: any) {
  return (
    <Button
      variant="contained"
      color="primary"
      onClick={props.onClick}
      disabled={props.disabled}
      style={{ borderRadius: 8, textTransform: 'uppercase', padding: '10px 24px', ...props.style }}
    >
      {props.children || props.label || props.text}
    </Button>
  );
}
