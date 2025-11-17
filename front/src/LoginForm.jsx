import { useState } from 'react';
import axios from 'axios';

const LoginForm = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/login', { username, password });
      setToken(res.data.token);
    } catch {
      alert('Login failed');
    }
  }

  return (
    <form onSubmit={handleLogin} style={{ marginTop: '40px' }}>
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        style={{ margin: '5px', padding: '8px' }}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ margin: '5px', padding: '8px' }}
      />
      <button type="submit" style={{ padding: '8px 16px' }}>Login</button>
    </form>
  );
};

export default LoginForm;
