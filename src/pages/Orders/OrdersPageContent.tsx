import PageTitle from '../../components/PageTitle';
import OrdersToolbar from './OrdersToolbar';
import OrdersTableWrapper from './OrdersTableWrapper';
import ViewOrderDialog from '../../components/dialogs/ViewOrderDialog';
import EditOrderDialog from '../../components/dialogs/EditOrderDialog';
import CancelOrderDialog from '../../components/dialogs/CancelOrderDialog';
import DeleteOrderDialog from '../../components/dialogs/DeleteOrderDialog';
import ConfirmDeleteDialog from '../../components/dialogs/ConfirmDeleteDialog';

export default function OrdersPageContent(props: any) {
  return (
    <>
      <PageTitle title="All Orders" subtitle="Here you can manage all orders of the pizzeria" />
      <OrdersToolbar
        search={props.search}
        status={props.status}
        onSearch={props.onSearch}
        onStatusChange={props.onStatusChange}
        onRefresh={props.onRefresh}
        total={props.orders.length}
      />
      <OrdersTableWrapper
        user={props.user}
        role={props.role}
        currency={props.currency}
        apiUrl={props.apiUrl}
        orders={props.orders}
        sortBy={props.sortBy}
        sortDir={props.sortDir}
        onSort={props.onSort}
        setSelectedOrder={props.setSelectedOrder}
        setOpenView={props.setOpenView}
        setOpenEdit={props.setOpenEdit}
        setOpenCancel={props.setOpenCancel}
        setOpenDelete={props.setOpenDelete}
      />

      <ViewOrderDialog open={props.openView} onClose={() => props.setOpenView(false)} order={props.selectedOrder} />
      <EditOrderDialog
        open={props.openEdit}
        onClose={() => props.setOpenEdit(false)}
        order={props.selectedOrder}
        onSaved={() => {
          props.setOpenEdit(false);
          props.onRefresh();
        }}
      />
      <CancelOrderDialog
        open={props.openCancel}
        handleClose={() => props.setOpenCancel(false)}
        handleConfirm={props.handleCancel}
        orderId={props.selectedOrder?.id}
      />
      <DeleteOrderDialog
        open={props.openDelete}
        onClose={() => props.setOpenDelete(false)}
        onConfirm={() => {
          props.setOpenDelete(false);
          props.setOpenConfirmDelete(true);
        }}
        order={props.selectedOrder}
      />
      <ConfirmDeleteDialog isOpen={props.openConfirmDelete} close={() => props.setOpenConfirmDelete(false)} confirm={props.handleDelete} />
    </>
  );
}
