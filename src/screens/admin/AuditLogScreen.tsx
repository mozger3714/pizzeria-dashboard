import { useEffect, useState } from 'react';
import axios from 'axios';
import { TextField } from '@mui/material';
import Layout from '../../layout/Layout';
import PageTitle from '../../components/PageTitle';
import AuditLogTable from './AuditLogTable';

export default function AuditLogScreen(props: any) {
  const [logs, setLogs] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios.get(props.apiUrl + '/auditLogs').then((res) => setLogs(res.data));
  }, []);

  const filtered = logs.filter((log) => (log.userEmail + ' ' + log.action).toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <PageTitle title="Audit log" subtitle={filtered.length + ' entries'} />
      <TextField label="Search in logs" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ mb: 4, width: 400 }} />
      <AuditLogTable logs={filtered} />
    </Layout>
  );
}
