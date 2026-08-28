import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const App: React.FC = () => {
  const { isAuthenticated, login, logout } = useAuth();
  const [tokenInput, setTokenInput] = useState('');

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#202020', color: '#fff' }}>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/" style={{ color: '#fff' }}>Catalog</Link>
          <Link to="/add-model" style={{ color: '#fff' }}>Add Model</Link>
        </nav>
        <div>
          {isAuthenticated ? (
            <button onClick={logout}>Logout</button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="password" 
                placeholder="EBRAINS Bearer Token" 
                value={tokenInput} 
                onChange={(e) => setTokenInput(e.target.value)} 
              />
              <button onClick={() => login(tokenInput)}>Authenticate</button>
            </div>
          )}
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default App;
