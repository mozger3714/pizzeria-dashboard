import { useState } from 'react';
import useSWR from 'swr';
import { Container } from '@mui/material';
import Layout from '../../layout/Layout';
import Heading from '../../components/Heading';
import SearchBar from '../../components/inputs/SearchBar';
import CustomersTable from './CustomersTable';
import CustomerDetailsDialog from '../../components/dialogs/CustomerDetailsDialog';
import DeleteCustomerDialog from '../../components/dialogs/DeleteCustomerDialog';
import Spinner from '../../components/Spinner';
import { deleteUser } from '../../services/userService';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function CustomersView(props: any) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data, isLoading, mutate } = useSWR(props.apiUrl + '/users?q=' + search, fetcher);

  const customers = (data || []).filter((u: any) => u.role === 'client');

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Container maxWidth="md">
        <Heading>Customers ({customers.length})</Heading>
        <SearchBar search={search} setSearch={setSearch} />
        {isLoading ? (
          <Spinner />
        ) : (
          <CustomersTable
            customers={customers}
            onDetails={(c: any) => {
              setSelected(c);
              setDetailsOpen(true);
            }}
            onDelete={(c: any) => {
              setSelected(c);
              setDeleteOpen(true);
            }}
          />
        )}
      </Container>
      {selected && <CustomerDetailsDialog open={detailsOpen} onClose={() => setDetailsOpen(false)} customer={selected} />}
      <DeleteCustomerDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        customer={selected}
        onDelete={async () => {
          await deleteUser(selected.id);
          setDeleteOpen(false);
          mutate();
        }}
      />
    </Layout>
  );
}
