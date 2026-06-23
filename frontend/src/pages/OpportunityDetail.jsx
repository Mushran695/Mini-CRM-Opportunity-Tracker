import { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { deleteOpportunity, getOpportunity, updateOpportunity } from '../services/api.js';
import OpportunityForm from '../components/OpportunityForm.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const OpportunityDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [opportunity, setOpportunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchOpportunity = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getOpportunity(id);
      setOpportunity(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load opportunity');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunity();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm('Delete this opportunity? This cannot be undone.');
    if (!confirmed) return;

    try {
      await deleteOpportunity(id);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete opportunity');
    }
  };

  const handleUpdate = async (values) => {
    try {
      const response = await updateOpportunity(id, values);
      setOpportunity(response.data.data);
      setSuccessMessage('Opportunity updated successfully');
      setEditing(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update opportunity');
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '2rem', textAlign: 'center' }}>
        <LoadingSpinner />
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <p className="text-muted">Opportunity not found.</p>
        </div>
      </div>
    );
  }

  const ownerIsCurrent = opportunity.owner?._id === user?.id;

  return (
    <div className="container" style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>{opportunity.customerName}</h1>
          <p className="text-muted">{opportunity.requirement}</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
          Back to dashboard
        </button>
      </div>

      {successMessage ? <div className="alert alert-success">{successMessage}</div> : null}
      {error ? <div className="alert alert-error">{error}</div> : null}

      {editing ? (
        <OpportunityForm initialValues={opportunity} onSubmit={handleUpdate} submitLabel="Update Opportunity" loading={false} />
      ) : (
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="grid grid-2" style={{ gap: '1rem' }}>
            <div>
              <p><strong>Contact Name:</strong> {opportunity.contactName || 'N/A'}</p>
              <p><strong>Contact Email:</strong> {opportunity.contactEmail || 'N/A'}</p>
              <p><strong>Contact Phone:</strong> {opportunity.contactPhone || 'N/A'}</p>
            </div>
            <div>
              <p><strong>Stage:</strong> {opportunity.stage}</p>
              <p><strong>Priority:</strong> {opportunity.priority}</p>
              <p><strong>Next Follow Up:</strong> {opportunity.nextFollowUpDate ? new Date(opportunity.nextFollowUpDate).toLocaleDateString() : 'None'}</p>
            </div>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <p><strong>Owner:</strong> {opportunity.owner?.name}</p>
            <p><strong>Created At:</strong> {new Date(opportunity.createdAt).toLocaleString()}</p>
          </div>
          {opportunity.notes ? (
            <div style={{ marginTop: '1rem' }}>
              <p><strong>Notes</strong></p>
              <p>{opportunity.notes}</p>
            </div>
          ) : null}
        </div>
      )}

      {ownerIsCurrent ? (
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={() => setEditing((prev) => !prev)}>
            {editing ? 'Cancel edit' : 'Edit Opportunity'}
          </button>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            Delete Opportunity
          </button>
        </div>
      ) : (
        <div className="card" style={{ padding: '1rem' }}>
          <p className="text-muted">Only the opportunity owner can edit or delete this record.</p>
        </div>
      )}
    </div>
  );
};

export default OpportunityDetail;
