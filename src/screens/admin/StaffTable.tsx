import { useReactTable, getCoreRowModel, flexRender, createColumnHelper } from '@tanstack/react-table';
import moment from 'moment';
import { Paper } from '@mui/material';
import EditButton from '../../components/buttons/EditButton';
import DangerButton from '../../components/buttons/DangerButton';

const columnHelper = createColumnHelper<any>();

export default function StaffTable({ staff, onEdit, onFire }: any) {
  const columns = [
    columnHelper.accessor((row) => row.firstName + ' ' + row.lastName, { id: 'name', header: 'Employee' }),
    columnHelper.accessor('position', { header: 'Position' }),
    columnHelper.accessor('email', { header: 'E-mail' }),
    columnHelper.accessor('phone', { header: 'Phone' }),
    columnHelper.accessor('salary', { header: 'Salary' }),
    columnHelper.accessor('contractType', { header: 'Contract' }),
    columnHelper.accessor('hiredAt', { header: 'Hired', cell: (info) => moment(info.getValue()).format('MM/DD/YYYY') }),
    columnHelper.accessor('active', { header: 'Active', cell: (info) => (info.getValue() ? 'Yes' : 'No') }),
    columnHelper.display({
      id: 'actions',
      cell: (info) => (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <EditButton onClick={() => onEdit(info.row.original)} />
          <DangerButton onClick={() => onFire(info.row.original)}>FIRE</DangerButton>
        </div>
      ),
    }),
  ];

  const table = useReactTable({ data: staff, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <Paper sx={{ overflow: 'hidden', borderRadius: 0 }}>
      <table style={{ width: '100%', fontFamily: 'Lato' }}>
        <thead style={{ background: '#4a148c', color: 'white' }}>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id} style={{ padding: '22px 12px', fontSize: 13 }}>
                  {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row, idx) => (
            <tr key={row.id} style={{ background: idx % 2 ? '#f3e5f5' : 'white' }}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} style={{ padding: '22px 12px', fontSize: 13 }}>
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
