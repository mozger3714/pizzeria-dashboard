import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPizzaSlice } from '@fortawesome/free-solid-svg-icons';
import { Avatar, Button, Box, Typography } from '@mui/material';

const Logo = styled.div`
  font-family: 'Comic Neue', cursive;
  font-size: 34px;
  font-weight: 700;
  color: white;
  display: flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
`;

export default function HeaderContent(props: any) {
  return (
    <>
      <Logo>
        <FontAwesomeIcon icon={faPizzaSlice} /> {props.settings.pizzeriaName || 'PizzaDash'}
      </Logo>
      <Box sx={{ flexGrow: 1 }} />
      <Typography sx={{ mr: 3, fontSize: 18, whiteSpace: 'nowrap' }}>Welcome back, {props.user?.firstName}! 👋</Typography>
      <Avatar sx={{ mx: 2, bgcolor: '#ffb300' }}>{props.user?.firstName?.[0]}</Avatar>
      <Button
        onClick={props.onLogout}
        variant="contained"
        sx={{ bgcolor: 'white', color: '#d32f2f', fontWeight: 900, '&:hover': { bgcolor: '#eee' } }}
      >
        LOGOUT
      </Button>
    </>
  );
}
