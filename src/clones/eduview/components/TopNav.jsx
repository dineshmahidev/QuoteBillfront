import React from 'react';
import { Home, LayoutGrid, Clock, BookOpen, Settings, Bell, Zap } from 'lucide-react';
import { CubeLogo, JacobAvatar } from './Illustrations';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'schedule', label: 'Schedule', icon: LayoutGrid },
  { id: 'activity', label: 'Activity', icon: Clock },
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function TopNav({ activeNav, setActiveNav, hasUnread, onToggleBell }) {
  return (
    <header className="edu-header">
      {/* Brand */}
      <div className="edu-brand">
        <CubeLogo size={38} />
        <span className="edu-brand-name">EduView</span>
      </div>

      {/* Center Nav Pill */}
      <nav className="edu-nav-pill" aria-label="Main Navigation">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveNav(id)}
              className={`edu-nav-item ${isActive ? 'is-active' : ''}`}
              title={label}
            >
              <Icon size={16} strokeWidth={2.2} className="edu-nav-icon" />
              {isActive && <span className="edu-nav-label">{label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Right Profile & Bell */}
      <div className="edu-user-area">
        <div className="edu-user-meta">
          <div className="edu-user-name">Hello, Jacob</div>
          <div className="edu-user-progress">
            <Zap size={12} fill="#9CA3AF" stroke="#9CA3AF" />
            <span>Progress: 76%</span>
          </div>
        </div>
        <JacobAvatar size={40} />
        <button
          type="button"
          className="edu-bell-btn"
          onClick={onToggleBell}
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={17} strokeWidth={2} />
          {hasUnread && <span className="edu-bell-dot" />}
        </button>
      </div>
    </header>
  );
}
