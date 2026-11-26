import { Box, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import SearchInput from '../../components/inputs/SearchInput';
import RoundButton from '../../components/buttons/RoundButton';
import BlueButton from '../../components/buttons/BlueButton';

export default function OrdersToolbar(props: any) {
  return (
    <Box sx={{ mb: 4, p: 3, bgcolor: '#fff', borderRadius: 2, boxShadow: 1 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <SearchInput value={props.search} onChange={props.onSearch} placeholder="Search orders..." />
        <FormControl size="small" sx={{ width: 120 }}>
          <InputLabel>Filter by status of the order</InputLabel>
          <Select value={props.status} label="Filter by status of the order" onChange={(e) => props.onStatusChange(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            <MenuItem value={0}>New</MenuItem>
            <MenuItem value={1}>Preparing</MenuItem>
            <MenuItem value={2}>Baking</MenuItem>
            <MenuItem value={3}>Ready</MenuItem>
            <MenuItem value={4}>Delivered</MenuItem>
            <MenuItem value={5}>Cancelled</MenuItem>
          </Select>
        </FormControl>
        <RoundButton onClick={props.onRefresh} icon={<RefreshIcon />} />
        <BlueButton onClick={() => alert('Export is not implemented yet')}>Export to Excel</BlueButton>
      </Box>
      <Typography sx={{ mt: 2, fontSize: 12, color: '#aaa' }}>
        Showing results for: "{props.search}" ({props.total} orders)
      </Typography>
    </Box>
  );
}
