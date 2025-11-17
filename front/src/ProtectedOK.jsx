import { useEffect, useState } from 'react';
import axios from 'axios';

const ProtectedOK = ({ token }) => {
  const [message, setMessage] = useState('Loading protected data...');

  useEffect(() => {
    if (!token) return;
    axios
      .get('http://localhost:3000/protected', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setMessage(res.data.message))
      .catch(err => {
        const status = err?.response?.status;
        const msg = err?.response?.data?.message;
        setMessage(`Access denied (${status} ${msg ?? ''})`.trim());
      });
  }, [token]);

  return (
    <div style={{ padding: 12, border: '1px solid #ccc', borderRadius: 8, width: 420, margin: '0 auto' }}>
      <h3>Protected (All users)</h3>
      <p>{message}</p>
      <p style={{ color: '#666', fontSize: 13 }}>
        This page requires any valid token.
      </p>
    </div>
  );
};

export default ProtectedOK;
