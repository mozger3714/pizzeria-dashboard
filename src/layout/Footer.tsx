import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { VERSION } from '../config';

export default function Footer() {
  const ctx = useContext(UserContext);

  return (
    <footer
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 64,
        background: '#263238',
        color: '#90a4ae',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 36px',
        zIndex: 1400,
        fontSize: 13,
      }}
    >
      <span>© 2021 PizzaDash. All rights reserved. | v{VERSION}</span>
      <span>Logged in as: {ctx?.user?.email}</span>
      <span>
        <a href="#">Privacy policy</a> | <a href="#">Terms</a> | <a href="#">Contact</a>
      </span>
    </footer>
  );
}
