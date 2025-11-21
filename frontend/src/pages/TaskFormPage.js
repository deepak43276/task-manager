import React, { useState, useEffect } from 'react';
import API from '../api';
import { useNavigate, useParams } from 'react-router-dom';

const TaskFormPage = () => {
  const { id } = useParams(); // if id exists = edit
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'pending',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      API.get(`/tasks/${id}`)
        .then((res) => {
          setForm({
            title: res.data.title,
            description: res.data.description || '',
            status: res.data.status,
          });
        })
        .catch(() => setError('Cannot load task'));
    }
  }, [id]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (id) {
        await API.put(`/tasks/${id}`, form);
      } else {
        await API.post('/tasks', form);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto' }}>
      <h2>{id ? 'Edit Task' : 'Create Task'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          style={{ width: '100%', marginBottom: 8 }}
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          style={{ width: '100%', marginBottom: 8 }}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button type="submit" style={{ width: '100%' }}>
          {id ? 'Update' : 'Create'}
        </button>
      </form>
    </div>
  );
};

export default TaskFormPage;
