import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import EditButton from '../../components/buttons/EditButton';
import DeleteButton from '../../components/buttons/DeleteButton';

const columnHelper = createColumnHelper<any>();

export default function MenuTable({ pizzas, currency, onEdit, onDelete }: any) {
  const columns = [
    columnHelper.accessor('id', { header: 'ID' }),
    columnHelper.accessor('name', { header: 'Name' }),
    columnHelper.accessor('category', { header: 'Category' }),
    columnHelper.accessor('price', { header: 'Price', cell: (info) => currency + info.getValue() }),
    columnHelper.accessor('available', { header: 'Available', cell: (info) => String(info.getValue()) }),
    columnHelper.display({
      id: 'actions',
      header: '',
      cell: (info) => (
        <>
          <EditButton onClick={() => onEdit(info.row.original)} />
          <DeleteButton onClick={() => onDelete(info.row.original)} />
        </>
      ),
    }),
  ];

  const table = useReactTable({ data: pizzas, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 4 }}>
      <Table>
        <TableHead sx={{ bgcolor: '#ffccbc' }}>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((h) => (
                <TableCell key={h.id} sx={{ fontWeight: 'bold', fontSize: 16, py: 3 }}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} hover>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} sx={{ py: 3 }}>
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
