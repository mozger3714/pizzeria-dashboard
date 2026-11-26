import { useEffect, useState } from 'react';
import axios from 'axios';
import Select from 'react-select';
import { Container } from '@mui/material';
import Layout from '../../layout/Layout';
import Title from '../../components/Title';
import SearchField from '../../components/inputs/SearchField';
import MenuGrid from './MenuGrid';
import Spinner from '../../components/Spinner';

export default function MenuView(props: any) {
  const [pizzas, setPizzas] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(props.apiUrl + '/pizzas').then((res) => {
      setPizzas(res.data);
      setLoading(false);
    });
  }, []);

  const onSearch = (e: any) => {
    setSearch(e.target.value);
    axios.get(props.apiUrl + '/pizzas?q=' + e.target.value).then((res) => setPizzas(res.data));
  };

  const categories = Array.from(new Set(pizzas.map((p) => p.category))).map((c) => ({ value: c, label: c }));
  const filtered = category ? pizzas.filter((p) => p.category === category.value) : pizzas;

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Container maxWidth="md">
        <Title text="Our menu" />
        <SearchField value={search} onChange={onSearch} />
        <div style={{ maxWidth: 300, marginBottom: 36 }}>
          <Select options={categories} value={category} onChange={setCategory} isClearable placeholder="Filter by category..." />
        </div>
        {loading ? <Spinner /> : <MenuGrid pizzas={filtered} currency={props.currency} />}
      </Container>
    </Layout>
  );
}
