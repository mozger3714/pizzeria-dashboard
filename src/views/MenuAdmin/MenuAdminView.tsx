import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../../layout/Layout';
import PageTitle from '../../components/PageTitle';
import AddButton from '../../components/buttons/AddButton';
import MenuTable from './MenuTable';
import AddPizzaDialog from '../../components/dialogs/AddPizzaDialog';
import EditPizzaDialog from '../../components/dialogs/EditPizzaDialog';
import DeletePizzaDialog from '../../components/dialogs/DeletePizzaDialog';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function MenuAdminView(props: any) {
  const [pizzas, setPizzas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const load = () => {
    setLoading(true);
    axios.get(props.apiUrl + '/pizzas').then((res) => {
      setPizzas(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const deletePizza = () => {
    axios.delete(props.apiUrl + '/pizzas/' + selected.id).then(() => {
      setDeleteOpen(false);
      load();
    });
  };

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <PageTitle title="Menu management" />
      <AddButton label="Add new pizza to the menu" onClick={() => setAddOpen(true)} />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <MenuTable
          pizzas={pizzas}
          currency={props.currency}
          onEdit={(p: any) => {
            setSelected(p);
            setEditOpen(true);
          }}
          onDelete={(p: any) => {
            setSelected(p);
            setDeleteOpen(true);
          }}
        />
      )}
      <AddPizzaDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        apiUrl={props.apiUrl}
        onSaved={() => {
          setAddOpen(false);
          load();
        }}
      />
      <EditPizzaDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        pizza={selected}
        apiUrl={props.apiUrl}
        onSaved={() => {
          setEditOpen(false);
          load();
        }}
      />
      <DeletePizzaDialog open={deleteOpen} onClose={() => setDeleteOpen(false)} onDelete={deletePizza} pizza={selected} />
    </Layout>
  );
}
