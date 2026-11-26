import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Container } from '@mui/material';
import Layout from '../../layout/Layout';
import PageTitle from '../../components/PageTitle';
import SearchInput from '../../components/inputs/SearchInput';
import UsersTable from './UsersTable';

export default function UsersRolesScreen(props: any) {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get(props.apiUrl + '/users?q=' + search).then((res) => setUsers(res.data));
  }, [search]);

  const changeRole = (user: any, role: string) => {
    axios.patch(props.apiUrl + '/users/' + user.id, { role }).then(() => {
      toast.success('Role of ' + user.email + ' changed to ' + role);
      setUsers(users.map((u) => (u.id === user.id ? { ...u, role } : u)));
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
      <Container maxWidth="lg">
        <PageTitle title="Users & roles" subtitle="Be careful! Changes are saved immediately." />
        <SearchInput value={search} onChange={setSearch} placeholder="Search users" />
        <UsersTable users={users} changeRole={changeRole} />
      </Container>
    </Layout>
  );
}
