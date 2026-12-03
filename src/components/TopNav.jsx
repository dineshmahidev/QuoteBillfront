import React, { useEffect, useRef, useState } from 'react';
import {
  Home,
  FileText,
  CreditCard,
  History,
  Settings,
  Users,
  Zap,
  UserPen,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { CubeLogo, JacobAvatar } from './Illustrations';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'quotations', label: 'Quotations', icon: FileText },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'history', label: 'History', icon: History },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function TopNav({
  activeNav,
  setActiveNav,
  collectionPct = 76,
  currentUser,
  onEditProfile,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSelectNav = (id) => {
    setActiveNav(id);
    setSidebarOpen(false);
  };

  return (
    <>
      <header className="edu-header">
        {/* Left: Hamburger (small screen) + Brand */}
        <div className="edu-brand">
          <button
            type="button"
            className="edu-hamburger-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={20} strokeWidth={2.2} />
          </button>
          <CubeLogo size={38} />
          <span className="edu-brand-name">QuoteBill</span>
        </div>

        {/* Center Nav Pill (Desktop) */}
        <nav className="edu-nav-pill" aria-label="Main Navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectNav(id)}
                className={`edu-nav-item ${isActive ? 'is-active' : ''}`}
                title={label}
              >
                <Icon size={16} strokeWidth={2.2} className="edu-nav-icon" />
                <span className="edu-nav-label">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Clickable Profile */}
        <div className="edu-profile-wrap" ref={menuRef}>
          <button
            type="button"
            className="edu-profile-trigger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
          >
            <div className="edu-user-meta">
              <div className="edu-user-name">Hello, {currentUser?.name || 'Jacob'}</div>
              <div className="edu-user-progress">
                <Zap size={12} fill="#9CA3AF" stroke="#9CA3AF" />
                <span>Collected: {collectionPct}%</span>
              </div>
            </div>

            <div className="edu-avatar-frame">
              {currentUser?.avatar ? (
                <img src={currentUser.avatar} alt={currentUser.name} />
              ) : (
                <JacobAvatar size={40} />
              )}
            </div>
            <ChevronDown size={14} color="#9CA3AF" />
          </button>

          {menuOpen && (
            <div className="edu-profile-dropdown">
              <div className="edu-dropdown-head">
                <strong>{currentUser?.name || 'Jacob'}</strong>
                <span>{currentUser?.email || 'jacob@quotebill.in'}</span>
              </div>
              <button
                type="button"
                className="edu-dropdown-item"
                onClick={() => {
                  setMenuOpen(false);
                  onEditProfile?.();
                }}
              >
                <UserPen size={15} />
                <span>Edit Profile</span>
              </button>
              <button
                type="button"
                className="edu-dropdown-item"
                onClick={() => {
                  setMenuOpen(false);
                  handleSelectNav('users');
                }}
              >
                <Users size={15} />
                <span>Manage Users</span>
              </button>
              <div className="edu-dropdown-divider" />
              <button
                type="button"
                className="edu-dropdown-item is-danger"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout?.();
                }}
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Small Screen Slide-Out Sidebar */}
      {sidebarOpen && (
        <div
          className="edu-mobile-backdrop"
          onClick={() => setSidebarOpen(false)}
          role="presentation"
        >
          <aside
            className="edu-mobile-sidebar"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile Navigation"
          >
            <div className="edu-sidebar-top">
              <div className="edu-brand">
                <CubeLogo size={34} />
                <span className="edu-brand-name">QuoteBill</span>
              </div>
              <button
                type="button"
                className="edu-sidebar-close"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className="edu-sidebar-user">
              <div className="edu-avatar-frame" style={{ width: 38, height: 38 }}>
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt={currentUser.name} />
                ) : (
                  <JacobAvatar size={38} />
                )}
              </div>
              <div>
                <div className="edu-user-name">{currentUser?.name || 'Jacob'}</div>
                <div className="edu-user-progress">
                  <Zap size={11} fill="#9CA3AF" stroke="#9CA3AF" />
                  <span>Collected: {collectionPct}%</span>
                </div>
              </div>
            </div>

            <nav className="edu-sidebar-nav">
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                const isActive = activeNav === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectNav(id)}
                    className={`edu-sidebar-item ${isActive ? 'is-active' : ''}`}
                  >
                    <Icon size={17} strokeWidth={2.2} className="edu-nav-icon" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="edu-sidebar-footer">
              <button
                type="button"
                className="edu-sidebar-item"
                onClick={() => {
                  setSidebarOpen(false);
                  onEditProfile?.();
                }}
              >
                <UserPen size={16} />
                <span>Edit Profile</span>
              </button>
              <button
                type="button"
                className="edu-sidebar-item is-danger"
                onClick={() => {
                  setSidebarOpen(false);
                  onLogout?.();
                }}
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
