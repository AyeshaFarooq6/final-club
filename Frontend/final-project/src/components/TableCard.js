import React from 'react';

function TableCard({ table, onStatusChange, onDelete }) {
  const badgeColor =
    table.status === 'available'
      ? 'bg-success'
      : table.status === 'occupied'
      ? 'bg-danger'
      : 'bg-warning text-dark';

  return (
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="card-title mb-0">
              Table #{table.number} ({table.type.toUpperCase()})
            </h5>
            <span className={`badge ${badgeColor}`}>{table.status}</span>
          </div>
          <p className="card-text text-muted mb-1">Size: {table.size}</p>
          <p className="card-text mb-3">
            <strong>Normal:</strong> PKR {table.normalRate}/hr |{' '}
            <strong>Peak:</strong> PKR {table.peakRate}/hr
          </p>
          <div className="d-flex gap-2">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() =>
                onStatusChange(
                  table._id,
                  table.status === 'available' ? 'occupied' : 'available'
                )
              }
            >
              Toggle Status
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(table._id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TableCard;
