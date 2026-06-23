const FilterBar = ({ filters, onFilterChange }) => {
  const stages = ['', 'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];
  const priorities = ['', 'Low', 'Medium', 'High'];

  return (
    <div className="card" style={{ padding: '1rem', display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ minWidth: '170px', flex: '1 1 200px' }}>
          <label htmlFor="stage">Stage</label>
          <select id="stage" name="stage" value={filters.stage} onChange={onFilterChange}>
            {stages.map((option) => (
              <option key={option} value={option}>{option || 'All stages'}</option>
            ))}
          </select>
        </div>
        <div style={{ minWidth: '170px', flex: '1 1 200px' }}>
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={filters.priority} onChange={onFilterChange}>
            {priorities.map((option) => (
              <option key={option} value={option}>{option || 'All priorities'}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
