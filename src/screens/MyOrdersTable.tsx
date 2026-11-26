import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { Table, TableBody, TableCell, TableHead, TableRow, Button } from '@mui/material';
import EmptyState from '../components/EmptyState';

export default function MyOrdersTable({ orders, currency, onCancel }: any) {
  const columns: any[] = [
    { accessorKey: 'id', header: '#' },
    { accessorKey: 'createdAt', header: 'Date' },
    { header: 'Pizza', cell: ({ row }: any) => row.original.items[0]?.pizzaName },
    { header: 'Total', cell: ({ row }: any) => row.original.total + ' ' + currency },
    { accessorKey: 'status', header: 'Status' },
    { header: 'Delivery address', cell: ({ row }: any) => '' + row.original.address },
    {
      header: '',
      id: 'actions',
      cell: ({ row }: any) => (
        <>
          <Button size="small" onClick={() => alert('Coming soon!')}>
            Reorder
          </Button>
          <Button size="small" color="error" onClick={() => onCancel(row.original)}>
            Cancel
          </Button>
        </>
      ),
    },
  ];

  const table = useReactTable({ data: orders, columns, getCoreRowModel: getCoreRowModel() });

  if (orders.length === 0) return <EmptyState text="You have no orders yet :(" />;

  return (
    <Table>
      <TableHead>
        {table.getHeaderGroups().map((hg) => (
          <TableRow key={hg.id}>
            {hg.headers.map((h) => (
              <TableCell key={h.id} style={{ fontWeight: 900, background: '#ffebee' }}>
                {flexRender(h.column.columnDef.header, h.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableHead>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id} style={{ padding: 28 }}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
