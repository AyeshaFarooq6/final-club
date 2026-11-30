import React, { useState } from 'react';

function AddTableForm({ onAddTable, loading }) {
  const [formData, setFormData] = useState({
    number: '',
    type: 'snooker',
    size: '12ft',
    normalRate: 600,
    peakRate: 800,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.number) return;
    onAddTable({
      ...formData,
      number: Number(formData.number),
      normalRate: Number(formData.normalRate),
      peakRate: Number(formData.peakRate),
    });
    setFormData({ ...formData, number: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm">
      <h5 className="mb-3">Add New Snooker / Pool Table</h5>
      <div className="row g-2">
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Table #"
            value={formData.number}
            onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="snooker">Snooker</option>
            <option value="pool">Pool</option>
          </select>
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={formData.size}
            onChange={(e) => setFormData({ ...formData, size: e.target.value })}
          >
            <option value="12ft">12ft</option>
            <option value="10ft">10ft</option>
            <option value="6ft">6ft</option>
          </select>
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Normal Rate"
            value={formData.normalRate}
            onChange={(e) => setFormData({ ...formData, normalRate: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Peak Rate"
            value={formData.peakRate}
            onChange={(e) => setFormData({ ...formData, peakRate: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-success w-100" disabled={loading}>
            {loading ? 'Adding...' : 'Add Table'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default AddTableForm;
