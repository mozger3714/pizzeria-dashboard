import { useEffect, useState } from 'react';
import OrdersPageContent from './OrdersPageContent';
import { getOrders, deleteOrder, cancelOrder } from '../../services/orderService';

export default function OrdersPageContainer(props: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<any>('');
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [openView, setOpenView] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openCancel, setOpenCancel] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);

  const loadOrders = () => {
    getOrders(search, status).then((data) => setOrders(data));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleSearch = (value: string) => {
    setSearch(value);
    getOrders(value, status).then((data) => setOrders(data));
  };

  const handleStatusChange = (value: any) => {
    setStatus(value);
    getOrders('', value).then((data) => setOrders(data));
  };

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDir('asc');
    }
  };

  const sorted = [...orders].sort((a, b) => {
    const r = String(a[sortBy]).localeCompare(String(b[sortBy]));
    return sortDir === 'asc' ? r : -r;
  });

  const handleDelete = async () => {
    await deleteOrder(selectedOrder.id);
    setOpenConfirmDelete(false);
    loadOrders();
  };

  const handleCancel = async () => {
    await cancelOrder(selectedOrder.id);
    setOpenCancel(false);
    loadOrders();
  };

  return (
    <OrdersPageContent
      user={props.user}
      role={props.role}
      currency={props.currency}
      apiUrl={props.apiUrl}
      orders={sorted}
      search={search}
      status={status}
      sortBy={sortBy}
      sortDir={sortDir}
      onSearch={handleSearch}
      onStatusChange={handleStatusChange}
      onSort={handleSort}
      onRefresh={loadOrders}
      selectedOrder={selectedOrder}
      setSelectedOrder={setSelectedOrder}
      openView={openView}
      setOpenView={setOpenView}
      openEdit={openEdit}
      setOpenEdit={setOpenEdit}
      openCancel={openCancel}
      setOpenCancel={setOpenCancel}
      openDelete={openDelete}
      setOpenDelete={setOpenDelete}
      openConfirmDelete={openConfirmDelete}
      setOpenConfirmDelete={setOpenConfirmDelete}
      handleDelete={handleDelete}
      handleCancel={handleCancel}
    />
  );
}
