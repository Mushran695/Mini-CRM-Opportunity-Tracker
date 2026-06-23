import { useEffect, useState } from 'react';

const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];
const priorities = ['Low', 'Medium', 'High'];

const OpportunityForm = ({ initialValues = {}, onSubmit, submitLabel = 'Save', errorMessage, loading }) => {
  const [values, setValues] = useState({
    customerName: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    requirement: '',
    estimatedValue: 0,
    stage: 'New',
    priority: 'Medium',
    nextFollowUpDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues && Object.keys(initialValues).length) {
      setValues({
        customerName: initialValues.customerName || '',
        contactName: initialValues.contactName || '',
        contactEmail: initialValues.contactEmail || '',
        contactPhone: initialValues.contactPhone || '',
        requirement: initialValues.requirement || '',
        estimatedValue: initialValues.estimatedValue ?? 0,
        stage: initialValues.stage || 'New',
        priority: initialValues.priority || 'Medium',
        nextFollowUpDate: initialValues.nextFollowUpDate ? initialValues.nextFollowUpDate.split('T')[0] : '',
        notes: initialValues.notes || '',
      });
    }
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: name === 'estimatedValue' ? Number(value) : value }));
  };

  const validate = () => {
    const next = {};
    if (!values.customerName.trim()) next.customerName = 'Customer name is required';
    if (!values.requirement.trim()) next.requirement = 'Requirement is required';
    if (values.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contactEmail)) {
      next.contactEmail = 'Contact email must be valid';
    }
    if (values.estimatedValue < 0) next.estimatedValue = 'Estimated value must be 0 or greater';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  };

  return (
    <form className="card" style={{ padding: '1.5rem', display: 'grid', gap: '1rem' }} onSubmit={handleSubmit}>
      {errorMessage ? <div className="alert alert-error">{errorMessage}</div> : null}
      <div className="grid grid-2">
        <div className="form-group">
          <label htmlFor="customerName">Customer Name</label>
          <input id="customerName" name="customerName" value={values.customerName} onChange={handleChange} />
          {errors.customerName ? <p className="text-muted" style={{ color: '#b91c1c' }}>{errors.customerName}</p> : null}
        </div>
        <div className="form-group">
          <label htmlFor="contactName">Contact Name</label>
          <input id="contactName" name="contactName" value={values.contactName} onChange={handleChange} />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label htmlFor="contactEmail">Contact Email</label>
          <input id="contactEmail" name="contactEmail" type="email" value={values.contactEmail} onChange={handleChange} />
          {errors.contactEmail ? <p className="text-muted" style={{ color: '#b91c1c' }}>{errors.contactEmail}</p> : null}
        </div>
        <div className="form-group">
          <label htmlFor="contactPhone">Contact Phone</label>
          <input id="contactPhone" name="contactPhone" value={values.contactPhone} onChange={handleChange} />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="requirement">Requirement Summary</label>
        <textarea id="requirement" name="requirement" rows="4" value={values.requirement} onChange={handleChange} />
        {errors.requirement ? <p className="text-muted" style={{ color: '#b91c1c' }}>{errors.requirement}</p> : null}
      </div>

      <div className="grid grid-3">
        <div className="form-group">
          <label htmlFor="estimatedValue">Estimated Value</label>
          <input id="estimatedValue" name="estimatedValue" type="number" min="0" value={values.estimatedValue} onChange={handleChange} />
          {errors.estimatedValue ? <p className="text-muted" style={{ color: '#b91c1c' }}>{errors.estimatedValue}</p> : null}
        </div>
        <div className="form-group">
          <label htmlFor="stage">Stage</label>
          <select id="stage" name="stage" value={values.stage} onChange={handleChange}>
            {stages.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={values.priority} onChange={handleChange}>
            {priorities.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label htmlFor="nextFollowUpDate">Next Follow Up</label>
          <input id="nextFollowUpDate" name="nextFollowUpDate" type="date" value={values.nextFollowUpDate} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" rows="2" value={values.notes} onChange={handleChange} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default OpportunityForm;
