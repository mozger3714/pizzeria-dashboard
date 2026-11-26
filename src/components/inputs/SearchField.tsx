import { TextField } from '@mui/material';

export default function SearchField(props: any) {
  return (
    <TextField
      label={props.label || 'Search for your favourite pizza by name, ingredient or description'}
      variant="filled"
      fullWidth
      value={props.value}
      onChange={props.onChange}
      sx={{ mb: 4, maxWidth: 360 }}
    />
  );
}
