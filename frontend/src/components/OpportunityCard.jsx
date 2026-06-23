import { Link } from 'react-router-dom';

const stageClassMap = {
  New: 'badge-new',
  Contacted: 'badge-contacted',
  Qualified: 'badge-qualified',
  'Proposal Sent': 'badge-proposal',
  Won: 'badge-won',
  Lost: 'badge-lost',
};

const priorityClassMap = {
  High: 'badge-high',
  Medium: 'badge-medium',
  Low: 'badge-low',
};

const OpportunityCard = ({ opportunity, currentUser, onDelete }) => {
  const ownerIsCurrent = opportunity.owner && opportunity.owner._id === currentUser?.id;
  const followUpDate = opportunity.nextFollowUpDate ? new Date(opportunity.nextFollowUpDate).toLocaleDateString() : 'None';

  return (
    <article className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ marginBottom: '0.5rem' }}>{opportunity.customerName}</h3>
          <p className="text-muted">{opportunity.requirement}</p>
        </div>
        <div style={{ textAlign: 'right', minWidth: '140px' }}>
          <span className={`badge ${stageClassMap[opportunity.stage] || 'badge-new'}`}>
            {opportunity.stage}
          </span>
          <span className={`badge ${priorityClassMap[opportunity.priority] || 'badge-medium'}`} style={{ marginLeft: '0.5rem' }}>
            {opportunity.priority}
          </span>
        </div>
      </div>
      <div className="grid" style={{ gap: '0.75rem' }}>
        <div>
          <strong>Value:</strong> ${opportunity.estimatedValue?.toLocaleString() ?? 0}
        </div>
        <div>
          <strong>Follow-up:</strong> {followUpDate}
        </div>
        <div>
          <strong>Owner:</strong> {opportunity.owner?.name || 'Unknown'} {ownerIsCurrent ? '(You)' : ''}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Link to={`/opportunities/${opportunity._id}`} className="btn btn-secondary" style={{ flex: '1 1 auto' }}>
          View details
        </Link>
        {ownerIsCurrent ? (
          <button type="button" className="btn btn-danger" onClick={() => onDelete(opportunity._id)} style={{ flex: '1 1 auto' }}>
            Delete
          </button>
        ) : null}
      </div>
    </article>
  );
};

export default OpportunityCard;
