import React, { useState } from 'react';
import { X, Upload, Save } from 'lucide-react';
import { JacobAvatar } from './Illustrations';

export default function EditProfileModal({ user, onSave, onClose }) {
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  const [password, setPassword] = useState('');

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSave({
      ...user,
      name: name.trim(),
      email: email.trim(),
      avatar,
      ...(password.trim() ? { password: password.trim() } : {}),
    });
  };

  return (
    <div className="pdf-modal-backdrop" role="dialog" aria-modal="true">
      <div className="profile-modal-card">
        <div className="card-header-row" style={{ marginBottom: 14 }}>
          <h3 className="progress-title" style={{ fontSize: 18 }}>
            Edit Profile
          </h3>
          <button type="button" className="qb-icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <form className="qb-stack-fields" onSubmit={handleSubmit}>
          <div className="st-logo-row" style={{ marginBottom: 4 }}>
            <div className="st-logo-preview" style={{ borderRadius: '50%' }}>
              {avatar ? (
                <img src={avatar} alt={name} />
              ) : (
                <JacobAvatar size={56} />
              )}
            </div>
            <label className="st-upload-btn">
              <Upload size={14} />
              <span>Change Avatar</span>
              <input type="file" accept="image/*" hidden onChange={handleAvatarUpload} />
            </label>
          </div>

          <label className="qb-field">
            <span>Full Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label className="qb-field">
            <span>Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="qb-field">
            <span>New Password (optional)</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank to keep current"
            />
          </label>

          <button type="submit" className="qb-primary-btn" style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}>
            <Save size={14} />
            <span>Save Profile</span>
          </button>
        </form>
      </div>
    </div>
  );
}
