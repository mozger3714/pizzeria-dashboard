import { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from '../../layout/Layout';
import Title from '../../components/Title';
import AddButton from '../../components/buttons/AddButton';
import StaffTable from './StaffTable';
import AddEmployeeDialog from '../../components/dialogs/AddEmployeeDialog';
import EditEmployeeDialog from '../../components/dialogs/EditEmployeeDialog';
import FireEmployeeDialog from '../../components/dialogs/FireEmployeeDialog';

export default function StaffScreen(props: any) {
  const [staff, setStaff] = useState<any[]>([]);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [fireOpen, setFireOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const load = async () => {
    const res = await axios.get(props.apiUrl + '/staff');
    setStaff(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Layout
      user={props.user}
      role={props.role}
      onLogout={props.onLogout}
      apiUrl={props.apiUrl}
      currency={props.currency}
    >
      <Title text="Staff & payroll" />
      <AddButton label="Add employee" onClick={() => setAddOpen(true)} />
      <StaffTable
        staff={staff}
        onEdit={(s: any) => {
          setSelected(s);
          setEditOpen(true);
        }}
        onFire={(s: any) => {
          setSelected(s);
          setFireOpen(true);
        }}
      />
      <AddEmployeeDialog open={addOpen} setOpen={setAddOpen} reload={load} apiUrl={props.apiUrl} />
      <EditEmployeeDialog open={editOpen} onClose={() => setEditOpen(false)} employee={selected} reload={load} apiUrl={props.apiUrl} />
      <FireEmployeeDialog
        open={fireOpen}
        close={() => setFireOpen(false)}
        employee={selected}
        fire={async () => {
          await axios.delete(props.apiUrl + '/staff/' + selected.id);
          setFireOpen(false);
          load();
        }}
      />
    </Layout>
  );
}
