import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const Navbar = () => {
  const { user, switchRole } = useUser();

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#eee' }}>
      <div>
        <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
        <Link to="/reports" style={{ marginRight: '1rem' }}>Reports</Link>
        <Link to="/projects" style={{ marginRight: '1rem' }}>Projects</Link>
        <Link to="/graph">Dependency Graph</Link>
      </div>
      <div>
        <span style={{ marginRight: '1rem' }}>User: {user.username} ({user.role})</span>
        <button onClick={() => switchRole(user.role === 'RESEARCHER' ? 'READER' : 'RESEARCHER')}>
          Switch to {user.role === 'RESEARCHER' ? 'Reader' : 'Researcher'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
