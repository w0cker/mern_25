import { useState } from 'react';
import LoginForm from './LoginForm.jsx';
import ProtectedOK from './ProtectedOK.jsx';
import AdminArea from './AdminArea.jsx';

function App() {
  const [token, setToken] = useState(null);
  const [view, setView] = useState('menu'); // 'menu' | 'ok' | 'admin'
  const [profile, setProfile] = useState(null);
  if (!token) {
    return (
      <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
        <h1>JWT Demo — Roles</h1>
        <LoginForm setToken={(t) => { setToken(t); setView('menu'); }} />
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
      <h1>JWT Demo — Roles</h1>

      {view === 'menu' && (
        <div style={{ marginTop: 20 }}>
          <p>You are logged in.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button onClick={() => setView('ok')}>Go to Protected (All users)</button>
            <button onClick={() => setView('admin')}>Go to Admin area (Admins only)</button>
            <button onClick={() => { setToken(null); setView('menu'); }}>Logout</button>
          </div>
        </div>
      )}

      {view === 'ok' && (
        <div style={{ marginTop: 20 }}>
          <div style={{ marginBottom: 12 }}>
            <button onClick={() => setView('menu')}>Back</button>
            <button style={{ marginLeft: 8 }} onClick={() => { setToken(null); setView('menu'); }}>Logout</button>
          </div>
          <ProtectedOK token={token} />
        </div>
      )}

      {view === 'admin' && (
        <div style={{ marginTop: 20 }}>
          <div style={{ marginBottom: 12 }}>
            <button onClick={() => setView('menu')}>Back</button>
            <button style={{ marginLeft: 8 }} onClick={() => { setToken(null); setView('menu'); }}>Logout</button>
            <br />
            <button onClick={() => setProfile('profile')}>Profile</button>
          </div>
          <AdminArea token={token} />
        </div>
      )}
         {view === 'profile' && (
        <div style={{ marginTop: 20 }}>
          <div style={{ marginBottom: 12 }}>
            <button onClick={() => setView('profile')}>profile</button>
            <button style={{ marginLeft: 8 }} onClick={() => { setToken(null); setView('menu'); }}>Logout</button>
            <br />
            <button onClick={() => setProfile('profile')}>Profile</button>
          </div>
          <AdminArea token={token} />
        </div>
      )}
    </div>
  );
}

export default App;
