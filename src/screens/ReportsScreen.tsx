import { useState } from 'react';
import { Chart as ChartJS, registerables } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { DatePicker, Button as AntButton, Space } from 'antd';
import _ from 'lodash';
import moment from 'moment';
import { Grid, Paper, Typography } from '@mui/material';
import Layout from '../layout/Layout';
import PageTitle from '../components/PageTitle';
import Spinner from '../components/Spinner';
import useFetch from '../hooks/useFetch';

ChartJS.register(...registerables);

const { RangePicker } = DatePicker;
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function ReportsScreen(props: any) {
  const { data: orders, loading } = useFetch(props.apiUrl + '/orders');
  const { data: sizes } = useFetch(props.apiUrl + '/sizes');
  const [range, setRange] = useState<any>(null);

  let content = <Spinner />;

  if (!loading && orders && sizes) {
    // revenue per weekday
    const revenuePerDay = DAYS.map((d, i) => _.sumBy(orders.filter((o: any) => new Date(o.createdAt).getDay() === i), 'total'));
    // orders by size
    const bySize = sizes.map((s: any) => orders.filter((o: any) => o.items.some((i: any) => i.sizeId === s.id)).length);
    // orders per hour
    const hours = _.range(10, 24);
    const perHour = hours.map((h) => orders.filter((o: any) => moment(o.createdAt).hour() === h).length);
    const conversion = (orders.filter((o: any) => o.converted).length / orders.filter((o: any) => o.visited).length) * 100;

    content = (
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h6">Conversion rate: {conversion}%</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h6">Revenue per weekday</Typography>
            <Bar data={{ labels: DAYS, datasets: [{ label: 'Revenue', data: revenuePerDay, backgroundColor: '#42a5f5' }] }} />
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h6">Orders by pizza size</Typography>
            <div style={{ maxWidth: 500, margin: '0 auto' }}>
              <Doughnut data={{ labels: sizes.map((s: any) => s.name), datasets: [{ data: bySize, backgroundColor: ['#ef5350', '#ab47bc', '#26a69a', '#ffca28'] }] }} />
            </div>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h6">Orders per hour</Typography>
            <Line data={{ labels: hours.map((h) => h + ':00'), datasets: [{ label: 'Orders', data: perHour, borderColor: '#66bb6a' }] }} />
          </Paper>
        </Grid>
      </Grid>
    );
  }

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <PageTitle
        title="Reports"
        subtitle={range ? 'From ' + range[0].format('YYYY-MM-DD') + ' to ' + range[1].format('YYYY-MM-DD') : 'All time'}
      />
      <Space style={{ marginBottom: 36 }}>
        <RangePicker onChange={(v) => setRange(v)} />
        <AntButton onClick={() => alert('Coming soon!')}>Export CSV</AntButton>
        <AntButton type="dashed" onClick={() => window.print()}>
          Export PDF
        </AntButton>
      </Space>
      {content}
    </Layout>
  );
}
