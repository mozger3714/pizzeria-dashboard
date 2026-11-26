import { Paper, Typography } from '@mui/material';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import _ from 'lodash';
import moment from 'moment';

const COLORS = ['#2196f3', '#ff9800', '#f44336', '#4caf50', '#9e9e9e', '#212121', '#e91e63'];

export default function DashboardCharts({ orders, pizzas }: any) {
  // orders per day
  const byDay = _.groupBy(orders, (o: any) => moment(o.createdAt).format('DD/MM'));
  const perDay = Object.keys(byDay).map((day) => ({ day, orders: byDay[day].length }));

  // revenue by pizza
  const revenueByPizza = pizzas.map((p: any) => {
    let revenue = 0;
    orders.forEach((o: any) => {
      o.items.forEach((i: any) => {
        if (i.pizzaId === p.id) revenue += i.lineTotal;
      });
    });
    return { name: p.name, revenue };
  });

  // orders by status
  const byStatus = _.countBy(orders, 'status');
  const statusData = Object.keys(byStatus).map((s) => ({ name: s, value: byStatus[s] }));

  return (
    <div>
      <Paper sx={{ p: 4, mb: 5 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Orders per day
        </Typography>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={perDay}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="orders" stroke="#d32f2f" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </Paper>

      <Paper sx={{ p: 4, mb: 5 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Revenue by pizza
        </Typography>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={revenueByPizza}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" interval={0} angle={-45} textAnchor="end" height={40} tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#ff9800" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      <Paper sx={{ p: 4, mb: 5 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Orders by status
        </Typography>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={150} label>
              {statusData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Paper>
    </div>
  );
}
