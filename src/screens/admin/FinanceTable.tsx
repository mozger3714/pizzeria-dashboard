import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table';
import { Paper } from '@mui/material';
import { formatPrice } from '../../utils/helpers';

const ch = createColumnHelper<any>();

export default function FinanceTable({ rows }: any) {
  const columns = [
    ch.accessor('month', { header: 'Month' }),
    ch.accessor('revenue', { header: 'Revenue', cell: (i) => formatPrice(i.getValue()) }),
    ch.accessor('costs', { header: 'Costs', cell: (i) => formatPrice(i.getValue()) }),
    ch.accessor('payroll', { header: 'Payroll', cell: (i) => formatPrice(i.getValue()) }),
    ch.accessor('profit', { header: 'Profit', cell: (i) => <b style={{ color: i.getValue() < 0 ? 'red' : 'green' }}>{formatPrice(i.getValue())}</b> }),
  ];

  const table = useReactTable({ data: rows, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <Paper sx={{ p: 3 }}>
      <table className="table table-bordered table-hover">
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id}>{flexRender(h.column.columnDef.header, h.getContext())}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} style={{ padding: 18 }}>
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
