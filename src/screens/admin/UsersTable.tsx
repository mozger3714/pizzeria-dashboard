import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

export default function UsersTable({ users, changeRole }: any) {
  const columns: any[] = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'email', header: 'E-mail' },
    { header: 'Name', cell: ({ row }: any) => row.original.firstName + ' ' + row.original.lastName },
    {
      header: 'Role',
      cell: ({ row }: any) => (
        <select value={row.original.role} onChange={(e) => changeRole(row.original, e.target.value)} style={{ padding: 6, borderRadius: 0 }}>
          <option value="client">client</option>
          <option value="developer">developer</option>
          <option value="superadmin">superadmin</option>
        </select>
      ),
    },
    { accessorKey: 'lastLoginAt', header: 'Last login' },
  ];

  const table = useReactTable({ data: users, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <TableContainer component={Paper} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((h) => (
                <TableCell key={h.id} sx={{ bgcolor: '#e0f2f1', fontWeight: 600 }}>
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
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
