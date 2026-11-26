import { useEffect, useState } from 'react';
import axios from 'axios';
import { TextField } from '@mui/material';
import Layout from '../../layout/Layout';
import PageTitle from '../../components/PageTitle';
import InventoryTable from './InventoryTable';
import RestockDialog from '../../components/dialogs/RestockDialog';
import DeleteIngredientDialog from '../../components/dialogs/DeleteIngredientDialog';
import Loader from '../../components/Loader';

export default function InventoryView(props: any) {
  const [ingredients, setIngredients] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);
  const [restockOpen, setRestockOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const load = () => {
    axios.get(props.apiUrl + '/ingredients').then((res) => {
      setIngredients(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const Search = () => (
    <TextField label="Search ingredient" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ mb: 4 }} size="small" />
  );

  const filtered = ingredients.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <Loader />;

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <PageTitle title="Inventory" subtitle="Ingredients and stock levels" />
      <Search />
      <InventoryTable
        ingredients={filtered}
        currency={props.currency}
        onRestock={(i: any) => {
          setSelected(i);
          setRestockOpen(true);
        }}
        onDelete={(i: any) => {
          setSelected(i);
          setDeleteOpen(true);
        }}
      />
      <RestockDialog
        open={restockOpen}
        onClose={() => setRestockOpen(false)}
        ingredient={selected}
        apiUrl={props.apiUrl}
        onDone={() => {
          setRestockOpen(false);
          load();
        }}
      />
      <DeleteIngredientDialog
        opened={deleteOpen}
        onCancel={() => setDeleteOpen(false)}
        ingredient={selected}
        onSubmit={() => {
          axios.delete(props.apiUrl + '/ingredients/' + selected.id).then(() => {
            setDeleteOpen(false);
            load();
          });
        }}
      />
    </Layout>
  );
}
