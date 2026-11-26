import { Paper, Typography } from '@mui/material';
import OrdersTable from './OrdersTable';

export default function OrdersTableWrapper(props: any) {
  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Orders list
      </Typography>
      <OrdersTable
        user={props.user}
        role={props.role}
        currency={props.currency}
        apiUrl={props.apiUrl}
        orders={props.orders}
        sortBy={props.sortBy}
        sortDir={props.sortDir}
        onSort={props.onSort}
        setSelectedOrder={props.setSelectedOrder}
        setOpenView={props.setOpenView}
        setOpenEdit={props.setOpenEdit}
        setOpenCancel={props.setOpenCancel}
        setOpenDelete={props.setOpenDelete}
      />
    </Paper>
  );
}
