import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table';
import { Paper, Typography } from '@mui/material';
import StatusBadge from '../../components/StatusBadge';

const columnHelper = createColumnHelper<any>();

export default function RecentOrdersTable({ orders, currency }: any) {
  // last 20 orders
  const recent = orders.slice(0, 20);

  const columns = [
    columnHelper.accessor('id', { header: 'Order' }),
    columnHelper.accessor('customerName', { header: 'Customer' }),
    columnHelper.accessor('total', { header: 'Total', cell: (info) => currency + info.getValue() }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <StatusBadge status={info.getValue()} /> }),
    columnHelper.accessor('createdAt', { header: 'Date', cell: (info) => new Date(info.getValue()).toLocaleString() }),
  ];

  const table = useReactTable({ data: recent, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <Paper sx={{ p: 4, mb: 5 }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Recent orders
      </Typography>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id} style={{ textAlign: 'left', padding: 16, borderBottom: '2px solid #ff9800', color: '#ff9800' }}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} style={{ padding: 16, borderBottom: '1px solid #eee' }}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Paper>
  );
}
