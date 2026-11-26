import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { Button } from '@mui/material';
import dayjs from 'dayjs';

export default function CustomersTable({ customers, onDetails, onDelete }: any) {
  const columns: any[] = [
    { header: 'Name', cell: ({ row }: any) => row.original.firstName + ' ' + row.original.lastName },
    { accessorKey: 'email', header: 'Email' },
    { accessorKey: 'phone', header: 'Phone' },
    { accessorKey: 'city', header: 'City' },
    { header: 'Orders', cell: ({ row }: any) => row.original.ordersCount ?? 'N/A' },
    { accessorKey: 'loyaltyPoints', header: 'Loyalty pts' },
    { header: 'Customer since', cell: ({ row }: any) => dayjs(row.original.createdAt).format('YYYY-MM-DD') },
    {
      header: 'Actions',
      cell: ({ row }: any) => (
        <div style={{ whiteSpace: 'nowrap' }}>
          <Button size="small" onClick={() => onDetails(row.original)}>
            Details
          </Button>
          <Button size="small" color="error" onClick={() => onDelete(row.original)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  const table = useReactTable({ data: customers, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <table className="table table-striped" style={{ background: 'white' }}>
      <thead className="table-dark">
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id}>
            {hg.headers.map((h) => (
              <th key={h.id} style={{ padding: 20 }}>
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
              <td key={cell.id} style={{ padding: 20 }}>
                <span className="cropped">{flexRender(cell.column.columnDef.cell, cell.getContext())}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
