import { useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { createOpportunity, deleteOpportunity, getOpportunities } from '../services/api.js';
import FilterBar from '../components/FilterBar.jsx';
import OpportunityCard from '../components/OpportunityCard.jsx';
import OpportunityForm from '../components/OpportunityForm.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [opportunities, setOpportunities] = useState([]);
  const [filters, setFilters] = useState({ stage: '', priority: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchOpportunities = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getOpportunities({ stage: filters.stage, priority: filters.priority });
      setOpportunities(response.data.data.opportunities);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load opportunities');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, [filters]);

  const handleFilterChange = (event) => {
    setFilters((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleCreate = async (values) => {
    setFormError('');
    try {
      await createOpportunity(values);
      setSuccessMessage('Opportunity created successfully');
      setCreating(false);
      fetchOpportunities();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Could not create the opportunity');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this opportunity? This cannot be undone.');
    if (!confirmed) return;
    try {
      await deleteOpportunity(id);
      setSuccessMessage('Opportunity deleted successfully');
      fetchOpportunities();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the opportunity');
    }
  };

  const summary = useMemo(() => {
    const totalValue = opportunities.reduce((sum, item) => sum + Number(item.estimatedValue || 0), 0);
    const wonValue = opportunities
      .filter((item) => item.stage === 'Won')
      .reduce((sum, item) => sum + Number(item.estimatedValue || 0), 0);
    const highCount = opportunities.filter((item) => item.priority === 'High').length;
    return { totalValue, wonValue, highCount };
  }, [opportunities]);

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h1>Opportunity pipeline</h1>
          <p className="text-muted">Track, qualify, and manage shared deals with your sales team.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setCreating((prev) => !prev)}>
          {creating ? 'Hide form' : 'New Opportunity'}
        </button>
      </div>

      {successMessage ? <div className="alert alert-success">{successMessage}</div> : null}
      {error ? <div className="alert alert-error">{error}</div> : null}

      {creating ? <OpportunityForm onSubmit={handleCreate} errorMessage={formError} loading={false} /> : null}

      <div className="grid grid-3" style={{ gap: '1rem' }}>
        <div className="card" style={{ padding: '1rem' }}>
          <h3>Total pipeline value</h3>
          <p style={{ marginTop: '0.5rem', fontSize: '1.5rem', fontWeight: 700 }}>${summary.totalValue.toLocaleString()}</p>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <h3>Won value</h3>
          <p style={{ marginTop: '0.5rem', fontSize: '1.5rem', fontWeight: 700 }}>${summary.wonValue.toLocaleString()}</p>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <h3>High priority deals</h3>
          <p style={{ marginTop: '0.5rem', fontSize: '1.5rem', fontWeight: 700 }}>{summary.highCount}</p>
        </div>
      </div>

      <FilterBar filters={filters} onFilterChange={handleFilterChange} />

      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}><LoadingSpinner /></div>
      ) : opportunities.length === 0 ? (
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>No opportunities yet</h2>
          <p className="text-muted">Use the "New Opportunity" button to add the first deal.</p>
        </div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {opportunities.map((opportunity) => (
            <OpportunityCard
              key={opportunity._id}
              opportunity={opportunity}
              currentUser={user}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
