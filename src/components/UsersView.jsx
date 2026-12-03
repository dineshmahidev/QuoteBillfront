import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Users, Search, ShieldCheck } from 'lucide-react';
import { MiniAvatar, UsersIllustration } from './Illustrations';

const EMPTY_USER = {
  name: '',
  email: '',
  role: 'Staff',
  password: '',
};

export default function UsersView({
  users = [],
  currentUser,
  onCreateUser,
  onUpdateUser,
  onDeleteUser,
}) {
  const [form, setForm] = useState(EMPTY_USER);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.role || '').toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (editingId) {
      onUpdateUser(editingId, {
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        ...(form.password.trim() ? { password: form.password.trim() } : {}),
      });
      setEditingId(null);
    } else {
      onCreateUser({
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        password: form.password.trim() || 'password123',
      });
    }
    setForm(EMPTY_USER);
  };

  const handleEdit = (u) => {
    setEditingId(u.id);
    setForm({
      name: u.name,
      email: u.email,
      role: u.role || 'Staff',
      password: '',
    });
  };

  return (
    <div className="qb-two-col">
      {/* Left: Add / Edit User Form */}
      <div className="qb-side-col">
        <div className="olympiad-card qb-mini-hero">
          <div className="olympiad-content">
            <h2 className="olympiad-title">
              User
              <br />
              Management
            </h2>
            <p className="olympiad-desc">
              Add team members and control <span className="olympiad-highlight">roles &amp; access</span>.
            </p>
          </div>
          <div className="olympiad-trophy">
            <UsersIllustration />
          </div>
        </div>

        <form className="qb-card-white qb-stack-fields" onSubmit={handleSubmit}>
          <div className="card-header-row">
            <h3 className="card-header-title">
              {editingId ? 'Edit User' : 'Add New User'}
            </h3>
            {editingId && (
              <button
                type="button"
                className="qb-add-item-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_USER);
                }}
              >
                Cancel
              </button>
            )}
          </div>

          <label className="qb-field">
            <span>Full Name *</span>
            <input
              type="text"
              placeholder="e.g. Priya Nair"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>

          <label className="qb-field">
            <span>Email Address *</span>
            <input
              type="email"
              placeholder="priya@quotebill.in"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>

          <label className="qb-field">
            <span>Role</span>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="Admin">Admin</option>
              <option value="Staff">Staff</option>
              <option value="Viewer">Viewer</option>
            </select>
          </label>

          <label className="qb-field">
            <span>{editingId ? 'New Password (optional)' : 'Password *'}</span>
            <input
              type="password"
              placeholder={editingId ? 'Leave blank to keep current' : 'Min 4 characters'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required={!editingId}
            />
          </label>

          <button type="submit" className="qb-primary-btn" style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={14} />
            <span>{editingId ? 'Update User' : 'Create User'}</span>
          </button>
        </form>
      </div>

      {/* Right: Users Directory */}
      <div className="edu-col-center">
        <div className="progress-header" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="progress-title">Team Users ({users.length})</h1>
            <p className="qb-subtext">Manage accounts connected to QuoteBill</p>
          </div>

          <div className="qb-search-box">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search name, email, role..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="qb-bill-list">
          {filtered.map((u) => {
            const isSelf = currentUser?.email === u.email;
            return (
              <div key={u.id} className="qb-bill-card">
                <div className="qb-bill-main">
                  <div className="qb-bill-icon" style={{ overflow: 'hidden' }}>
                    {u.avatar ? (
                      <img src={u.avatar} alt={u.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <MiniAvatar bg="#E0E7FF" hair="#4A2C1D" shirt="#6366F1" size={38} />
                    )}
                  </div>
                  <div>
                    <div className="qb-bill-title-row">
                      <span className="qb-bill-customer">{u.name}</span>
                      <span
                        className={`qb-status-badge ${
                          u.role === 'Admin'
                            ? 'status-approved'
                            : u.role === 'Staff'
                            ? 'status-sent'
                            : 'status-draft'
                        }`}
                      >
                        {u.role || 'Staff'}
                      </span>
                      {isSelf && (
                        <span className="qb-quote-id">
                          <ShieldCheck size={10} style={{ marginRight: 3 }} />
                          You
                        </span>
                      )}
                    </div>
                    <div className="qb-bill-meta">{u.email}</div>
                  </div>
                </div>

                <div className="qb-bill-actions">
                  <button
                    type="button"
                    className="qb-icon-btn"
                    title="Edit User"
                    onClick={() => handleEdit(u)}
                  >
                    <Edit2 size={14} />
                  </button>
                  {!isSelf && (
                    <button
                      type="button"
                      className="qb-icon-btn qb-icon-danger"
                      title="Delete User"
                      onClick={() => onDeleteUser(u.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="qb-card-white" style={{ textAlign: 'center', color: '#6b7280', padding: 32 }}>
              <Users size={22} style={{ marginBottom: 6 }} />
              <div>No users match your search.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
