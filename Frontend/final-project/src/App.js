import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import AddTableForm from './components/AddTableForm';
import TableCard from './components/TableCard';
import AuthForm from './components/AuthForm';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('finalShotUser');
    return saved ? JSON.parse(saved) : null;
  });
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [bookingTable, setBookingTable] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const authHeaders = user
    ? { headers: { Authorization: `Bearer ${user.token}` } }
    : {};

  const fetchTables = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/tables`);
      setTables(res.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch tables. Make sure backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchTables();
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('finalShotUser');
    setUser(null);
    setTables([]);
  };

  const handleAddTable = async (newTable) => {
    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE}/tables`, newTable, authHeaders);
      setTables([...tables, res.data.data]);
      setSuccess('Table added successfully!');
      setError('');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error adding table');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await axios.patch(
        `${API_BASE}/tables/${id}`,
        { status: newStatus },
        authHeaders
      );
      setTables(tables.map((t) => (t._id === id ? res.data.data : t)));
      setSuccess('Table status updated!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/tables/${id}`, authHeaders);
      setTables(tables.filter((t) => t._id !== id));
      setSuccess('Table deleted!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Only Admin can delete tables');
    }
  };

  const handleBookTable = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API_BASE}/bookings`,
        { table: bookingTable, startTime, endTime },
        authHeaders
      );
      setSuccess('Table booked successfully!');
      setError('');
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking conflict or error');
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-success fw-bold mb-0">
          🎱 Final Shot — Snooker Club Management
        </h2>
        {user && (
          <div className="d-flex align-items-center gap-3">
            <span className="badge bg-dark">
              {user.name} ({user.role.toUpperCase()})
            </span>
            <button className="btn btn-sm btn-outline-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>

      {!user ? (
        <AuthForm onAuthSuccess={(userData) => setUser(userData)} />
      ) : (
        <>
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {(user.role === 'admin' || user.role === 'manager') && (
            <AddTableForm onAddTable={handleAddTable} loading={loading} />
          )}

          <form onSubmit={handleBookTable} className="card p-3 mb-4 shadow-sm">
            <h5 className="mb-3">Book a Snooker Table (Overlap Protected)</h5>
            <div className="row g-2">
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={bookingTable}
                  onChange={(e) => setBookingTable(e.target.value)}
                  required
                >
                  <option value="">Select Table</option>
                  {tables.map((t) => (
                    <option key={t._id} value={t._id}>
                      Table #{t.number} ({t.type})
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <input
                  type="datetime-local"
                  className="form-control"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  type="datetime-local"
                  className="form-control"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-3">
                <button type="submit" className="btn btn-primary w-100">
                  Confirm Booking
                </button>
              </div>
            </div>
          </form>

          <div className="row">
            {tables.map((table) => (
              <TableCard
                key={table._id}
                table={table}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
