import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="card" style={{ marginBottom: '1rem', padding: '1rem 1.5rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <Link to="/dashboard" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
            Mini CRM Opportunity Tracker
          </Link>
          <p className="text-muted" style={{ marginTop: '0.25rem' }}>
            Shared sales pipeline for your team.
          </p>
        </div>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="text-muted">Signed in as {user.name}</span>
            <button type="button" className="btn btn-secondary" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
