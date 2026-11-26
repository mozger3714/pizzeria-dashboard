import { useEffect, useState } from 'react';
import { AppBar, Toolbar } from '@mui/material';
import axios from 'axios';
import HeaderContent from './HeaderContent';

export default function Header(props: any) {
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    axios.get(props.apiUrl + '/settings').then((res) => setSettings(res.data));
  }, []);

  return (
    <AppBar position="fixed" sx={{ height: 96, justifyContent: 'center', zIndex: 1300, bgcolor: '#d32f2f' }}>
      <Toolbar>
        <HeaderContent user={props.user} role={props.role} settings={settings} onLogout={props.onLogout} />
      </Toolbar>
    </AppBar>
  );
}
