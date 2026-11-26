import { useState } from 'react';
import axios from 'axios';
import { Box, TextField, Typography, Paper, Link } from '@mui/material';
import BigButton from '../components/buttons/BigButton';
import { API_URL } from '../config';

export default function LoginPage({ setUser }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL + '/users?email=' + email + '&password=' + password);
      console.log('login response', res.data);
      if (res.data.length > 0) {
        const user = res.data[0];
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('isLoggedIn', 'true');
        setUser(user);
        window.location.href = '/';
      } else {
        alert('Wrong email or password!!!');
      }
    } catch (e) {
      console.log(e);
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #ff7043 0%, #d32f2f 100%)',
      }}
    >
      <Paper sx={{ p: 6, width: 420, borderRadius: 6 }}>
        <Typography variant="h3" sx={{ fontFamily: 'Comic Neue', fontWeight: 700, mb: 1 }}>
          🍕 PizzaDash
        </Typography>
        <Typography sx={{ mb: 4, color: '#999' }}>Please log in to continue</Typography>
        <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
        <BigButton onClick={login} disabled={loading}>
          {loading ? 'Logging in...' : 'LOG IN'}
        </BigButton>
        <Typography sx={{ fontSize: 12, color: '#ddd', textAlign: 'center' }}>Demo: anna@example.com / pizza123</Typography>
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between' }}>
          <Link href="#" onClick={() => alert('Please contact the administrator')} sx={{ fontSize: 13 }}>
            Forgot password?
          </Link>
          <Link href="#" sx={{ fontSize: 13 }}>
            Register
          </Link>
        </Box>
      </Paper>
    </Box>
  );
}
