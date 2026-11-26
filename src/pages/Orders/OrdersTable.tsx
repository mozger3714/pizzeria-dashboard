import { useReactTable, getCoreRowModel, flexRender, ColumnDef } from '@tanstack/react-table';
import { IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import BlockIcon from '@mui/icons-material/Block';
import DeleteIcon from '@mui/icons-material/Delete';
import PrintIcon from '@mui/icons-material/Print';
import OrderStatusChip from '../../components/OrderStatusChip';
import EmptyState from '../../components/EmptyState';

export default function OrdersTable(props: any) {
  const columns: ColumnDef<any>[] = [
    { accessorKey: 'id', header: '#' },
    { id: 'customer', header: 'Customer', cell: ({ row }) => row.original.customer?.name },
    { id: 'pizza', header: 'Pizza', cell: ({ row }) => <span className="cropped">{row.original.items[0]?.pizzaName}</span> },
    { id: 'qty', header: 'Qty', cell: ({ row }) => row.original.items[0]?.quantity },
    { accessorKey: 'total', header: 'Total', cell: ({ getValue }) => getValue() + ' ' + props.currency },
    { accessorKey: 'status', header: 'Status', cell: ({ getValue }) => <OrderStatusChip status={getValue()} /> },
    { accessorKey: 'createdAt', header: 'Created', cell: ({ getValue }) => <span className="cropped">{getValue() as any}</span> },
    {
      id: 'address',
      header: 'Address',
      cell: ({ row }) => <span className="cropped">{row.original.address ? row.original.address.street + ' ' + row.original.address.houseNumber : '-'}</span>,
    },
    { id: 'phone', header: 'Phone', cell: ({ row }) => row.original.phone },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div style={{ display: 'flex' }}>
          <IconButton
            size="small"
            onClick={() => {
              props.setSelectedOrder(row.original);
              props.setOpenView(true);
            }}
          >
            <VisibilityIcon />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => {
              props.setSelectedOrder(row.original);
              props.setOpenEdit(true);
            }}
          >
            <EditIcon />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => {
              props.setSelectedOrder(row.original);
              props.setOpenCancel(true);
            }}
          >
            <BlockIcon />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => {
              props.setSelectedOrder(row.original);
              props.setOpenDelete(true);
            }}
          >
            <DeleteIcon />
          </IconButton>
          <IconButton size="small" onClick={() => window.print()}>
            <PrintIcon />
          </IconButton>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: props.orders,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (props.orders.length === 0) return <EmptyState text="No orders found" />;

  return (
    <TableContainer className="orders-table">
      <Table>
        <TableHead>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableCell key={header.id} className="table-header" onClick={() => props.onSort(header.column.id)} style={{ cursor: 'pointer', color: 'white' }}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {props.sortBy === header.column.id ? (props.sortDir === 'asc' ? ' ▲' : ' ▼') : ''}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} className="table-row">
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} className="table-cell">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
