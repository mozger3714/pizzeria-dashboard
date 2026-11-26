import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { Tag } from 'antd';
import { Table, TableBody, TableCell, TableHead, TableRow, Paper } from '@mui/material';
import moment from 'moment';

const actionColors: any = {
  LOGIN: 'green',
  LOGOUT: 'default',
  ORDER_CREATED: 'blue',
  ORDER_STATUS_CHANGED: 'cyan',
  ORDER_CANCELLED: 'red',
  MENU_ITEM_UPDATED: 'purple',
  PRICE_CHANGED: 'magenta',
  USER_ROLE_CHANGED: 'volcano',
  SETTINGS_UPDATED: 'gold',
};

export default function AuditLogTable({ logs }: any) {
  const columns: any[] = [
    { accessorKey: 'id', header: 'ID' },
    { accessorKey: 'timestamp', header: 'When', cell: ({ getValue }: any) => moment(getValue()).format('YYYY-MM-DD HH:mm:ss') },
    { accessorKey: 'userEmail', header: 'User' },
    { accessorKey: 'action', header: 'Action', cell: ({ getValue }: any) => <Tag color={actionColors[getValue()]}>{getValue()}</Tag> },
    { header: 'Entity', cell: ({ row }: any) => row.original.entity + '#' + row.original.entityId },
    { accessorKey: 'ip', header: 'IP' },
    {
      header: 'Details',
      cell: ({ row }: any) => <span className="cropped" style={{ maxWidth: 200 }}>{JSON.stringify(row.original.details)}</span>,
    },
  ];

  const table = useReactTable({ data: logs, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <Paper>
      <Table size="small">
        <TableHead>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((h) => (
                <TableCell key={h.id} sx={{ fontWeight: 'bold' }}>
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
                <TableCell key={cell.id} sx={{ fontSize: 12 }}>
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
