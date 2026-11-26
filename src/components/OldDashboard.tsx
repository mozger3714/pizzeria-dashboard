// @ts-nocheck
// OLD DASHBOARD - do not use, kept just in case
import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import axios from 'axios';

class OldDashboard extends React.Component<any, any> {
  constructor(props) {
    super(props);
    this.state = { orders: [] };
  }

  componentDidMount() {
    axios.get('http://localhost:3001/orders').then((res) => {
      this.setState({ orders: res.data });
    });
  }

  render() {
    const columns = [
      { field: 'id', headerName: 'ID', width: 90 },
      { field: 'customerName', headerName: 'Customer', width: 200 },
      { field: 'total', headerName: 'Total', width: 120 },
    ];
    return (
      <div className="dashboard-old">
        <h1>Dashboard</h1>
        {/* <Stats orders={this.state.orders} /> */}
        {/* <Charts orders={this.state.orders} /> */}
        <div style={{ height: 600 }}>
          <DataGrid rows={this.state.orders} columns={columns} pageSize={10} />
        </div>
      </div>
    );
  }
}

export default OldDashboard;
