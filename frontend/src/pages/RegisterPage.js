import React, { useState } from 'react';
import API from '../api';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/register', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="app-container" style={{ maxWidth: 460 }}>
      <h2>Register</h2>
      {error && (
        <div style={{
          background: "#fff0f0",
          color: "#ff4361",
          borderRadius: 8,
          fontWeight: 500,
          padding: "10px 18px",
          marginBottom: 20
        }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Name</label>
        <input
          className="input"
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Email Address</label>
        <input
          className="input"
          name="email"
          type="email"
          placeholder="your@email.com"
          value={form.email}
          onChange={handleChange}
          required
        />
        <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Password</label>
        <input
          className="input"
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <label style={{ display: "block", marginBottom: 6, fontWeight: 500 }}>Role</label>
        <select
          className="input"
          name="role"
          value={form.role}
          onChange={handleChange}
          style={{ marginBottom: 18 }}
        >
          <option value="user">User</option>
          <option value="admin">Admin (demo)</option>
        </select>
        <button type="submit" style={{ width: '100%', fontSize: '1.07rem', marginTop: 7 }}>
          Register
        </button>
        <div style={{ textAlign: "center", marginTop: 20 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ fontWeight: 500, color: "#4099ff" }}>
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
