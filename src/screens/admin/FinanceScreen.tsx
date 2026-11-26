import { useEffect, useState } from 'react';
import axios from 'axios';
import { Paper, Typography, Grid } from '@mui/material';
import Layout from '../../layout/Layout';
import PageTitle from '../../components/PageTitle';
import FinanceTable from './FinanceTable';
import Loader from '../../components/Loader';
import { formatMoney } from '../../utils/format';
import { money } from '../../lib/common';

export default function FinanceScreen(props: any) {
  const [orders, setOrders] = useState<any[]>(null);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);

  useEffect(() => {
    axios.get(props.apiUrl + '/orders').then((res) => setOrders(res.data));
    axios.get(props.apiUrl + '/expenses').then((res) => setExpenses(res.data));
    axios.get(props.apiUrl + '/staff').then((res) => setStaff(res.data));
  }, []);

  if (!orders) return <Loader />;

  const months = Array.from(new Set(expenses.map((e) => e.month)));
  const payroll = staff.filter((s) => s.active).reduce((sum, s) => sum + Number(s.salary), 0);

  const rows = months.map((m) => {
    const revenue = orders.filter((o) => o.createdAt.startsWith(m) && o.status !== 5).reduce((sum, o) => sum + o.total, 0);
    const costs = expenses.filter((e) => e.month === m).reduce((sum, e) => sum + e.amount, 0);
    return { month: m, revenue, costs, payroll, profit: revenue - costs - payroll };
  });

  const totalRevenue = rows.reduce((s, r) => s + r.revenue, 0);
  const totalProfit = rows.reduce((s, r) => s + r.profit, 0);

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <PageTitle title="Finance" subtitle="Revenue, costs and profit by month" />
      <Grid container spacing={4} sx={{ mb: 5 }}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4 }}>
            <Typography>Total revenue</Typography>
            <Typography variant="h4">{formatMoney(totalRevenue)}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4 }}>
            <Typography>Total profit</Typography>
            <Typography variant="h4" sx={{ color: totalProfit < 0 ? 'red' : 'green' }}>
              {totalProfit}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4 }}>
            <Typography>Monthly payroll</Typography>
            <Typography variant="h4">{money(payroll)}</Typography>
          </Paper>
        </Grid>
      </Grid>
      <FinanceTable rows={rows} currency={props.currency} />
    </Layout>
  );
}
