import { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import OpportunityDetail from './pages/OpportunityDetail.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <main className="page-shell container">
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div className="spinner" />
          <p style={{ marginTop: '1rem' }}>Loading session...</p>
        </div>
      </main>
    );
  }

  return (
    <div className="page-shell">
      <Navbar />
      <div className="container" style={{ paddingTop: '1rem' }}>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/opportunities/:id" element={<ProtectedRoute><OpportunityDetail /></ProtectedRoute>} />
          <Route path="/*" element={<Navigate to={user ? '/dashboard' : '/login'} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
