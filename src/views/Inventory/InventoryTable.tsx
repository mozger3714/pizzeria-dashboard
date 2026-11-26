import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table';
import { Table, TableBody, TableCell, TableHead, TableRow, Paper } from '@mui/material';
import moment from 'moment';
import GreenButton from '../../components/buttons/GreenButton';
import IconBtn from '../../components/buttons/IconBtn';
import DeleteIcon from '@mui/icons-material/Delete';

const ch = createColumnHelper<any>();

export default function InventoryTable(props: any) {
  const columns = [
    ch.accessor('name', { header: 'Ingredient' }),
    ch.accessor('stock', { header: 'In stock' }),
    ch.accessor('minStock', { header: 'Minimum' }),
    ch.accessor('supplier', { header: 'Supplier' }),
    ch.accessor('costPerUnit', { header: 'Cost', cell: (i) => i.getValue() + props.currency }),
    ch.accessor('lastRestockedAt', { header: 'Last restock', cell: (i) => moment(i.getValue()).format('L') }),
    ch.display({
      id: 'status',
      header: 'Status',
      cell: (i) =>
        i.row.original.stock < i.row.original.minStock ? <span style={{ color: 'red' }}>●</span> : <span style={{ color: 'green' }}>●</span>,
    }),
    ch.display({
      id: 'actions',
      header: 'Actions',
      cell: (i) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <GreenButton onClick={() => props.onRestock(i.row.original)}>Restock</GreenButton>
          <IconBtn onClick={() => props.onDelete(i.row.original)} color="red">
            <DeleteIcon />
          </IconBtn>
        </div>
      ),
    }),
  ];

  const table = useReactTable({ data: props.ingredients, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <Paper elevation={0} sx={{ border: '1px solid #ddd' }}>
      <Table size="small">
        <TableHead>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((h) => (
                <TableCell key={h.id} sx={{ bgcolor: '#37474f', color: '#fff', fontSize: 11 }}>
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
                <TableCell key={cell.id} sx={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', py: 2.5 }}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
