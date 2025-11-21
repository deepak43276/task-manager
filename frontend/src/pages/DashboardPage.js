import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, limit: 10 });

  const fetchTasks = async () => {
    const params = { page, limit: 10 };
    if (search) params.search = search;
    if (status) params.status = status;
    const res = await API.get('/tasks', { params });
    setTasks(res.data.data);
    setPagination(res.data.pagination);
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line
  }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const totalPages = Math.ceil(pagination.total / pagination.limit) || 1;

  return (
    <div className="app-container">

      {/* Top bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 28
      }}>
        <div>
          <h2>Task Dashboard</h2>
          <div style={{ fontSize: '1.07rem', color: '#425466', marginBottom: 0 }}>
            Logged in as <strong>{user?.name}</strong>
            <span style={{
              color: user?.role === 'admin' ? '#ff4361' : '#27a87d',
              marginLeft: 7, fontWeight: 500
            }}>({user?.role})</span>
          </div>
        </div>
        <button onClick={logout} style={{ marginLeft: 12 }}>
          Logout
        </button>
      </div>

      {/* CTA */}
      <div style={{ marginBottom: 18 }}>
        <Link to="/tasks/new" style={{
          fontWeight: 500, background: "linear-gradient(90deg,#36b1ff, #39e88c)",
          color: "#fff", padding: "8px 18px", borderRadius: 8, fontSize: "1.05rem"
        }}>
          + Create Task
        </Link>
      </div>

      {/* Search/filter row */}
      <div style={{
        marginBottom: 16, display: "flex", alignItems: "center", gap: 14
      }}>
        <input
          className="input"
          placeholder="Search by title"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 2 }}
        />
        <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button
          type="button"
          onClick={() => { setPage(1); fetchTasks(); }}
          style={{ padding: '12px 16px', marginLeft: 5, fontWeight: 500 }}
        >Filter</button>
      </div>

      {/* Tasks Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Created By</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>
                  No tasks found
                </td>
              </tr>
            )}
            {tasks.map((t) => (
              <tr key={t._id}>
                <td>{t.title}</td>
                <td>
                  <span style={{
                    color:
                      t.status === 'completed' ? '#27a87d' :
                      t.status === 'in-progress' ? '#ffc402' : '#7caaff',
                    fontWeight: 500
                  }}>
                    {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                  </span>
                </td>
                <td>
                  {t.createdBy?.email || 'You'}
                  {user?.role === 'admin' && t.createdBy?.role === 'admin' &&
                    <span style={{
                      display: 'inline-block', color: '#ff4361', fontWeight: 500,
                      fontSize: "0.92rem", marginLeft: 4
                    }}> (Admin)</span>}
                </td>
                <td>{new Date(t.createdAt).toLocaleString()}</td>
                <td>
                  <Link
                    to={`/tasks/${t._id}/edit`}
                    style={{
                      marginRight: 10, color: "#4099ff", fontWeight: 500
                    }}
                  >
                    Edit
                  </Link>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(t._id)}
                    style={{
                      background: "#fff0f3",
                      color: "#ff4361", border: "none", marginLeft: 5,
                      padding: "6px 14px", borderRadius: 8, fontWeight: 500,
                      cursor: "pointer", boxShadow: "none"
                    }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{
        marginTop: 22, display: "flex",
        justifyContent: "center", alignItems: "center", gap: 18
      }}>
        <button
          disabled={page <= 1}
          onClick={() => setPage(p => Math.max(1, p - 1))}
          style={{
            fontWeight: 500, padding: "9px 18px"
          }}>
          Prev
        </button>
        <span style={{ fontWeight: 500 }}>
          Page {page} / {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          style={{
            fontWeight: 500, padding: "9px 18px"
          }}>
          Next
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
