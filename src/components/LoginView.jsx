import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { CubeLogo } from './Illustrations';

export default function LoginView({ onLogin }) {
  const [email, setEmail] = useState('jacob@quotebill.in');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin(email.trim(), password);
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="edu-backdrop-stripes" aria-hidden="true" />
      <main className="edu-shell">
        <header className="edu-header">
          <div className="edu-brand">
            <CubeLogo size={38} />
            <span className="edu-brand-name">QuoteBill</span>
          </div>
        </header>

        <div className="edu-workspace login-workspace">
          <div className="login-card-wrap">
            <div className="olympiad-card login-hero-banner">
              <div className="olympiad-content" style={{ maxWidth: '100%' }}>
                <div className="login-badge">
                  <Sparkles size={13} />
                  <span>Billing &amp; Quotation Portal</span>
                </div>
                <h1 className="olympiad-title" style={{ fontSize: 26, marginTop: 8 }}>
                  Welcome back to QuoteBill
                </h1>
                <p className="olympiad-desc" style={{ marginBottom: 0 }}>
                  Sign in to manage <span className="olympiad-highlight">customer quotations</span>, invoices, and team users.
                </p>
              </div>
            </div>

            <form className="login-form-card" onSubmit={handleSubmit}>
              {error && <div className="login-error">{error}</div>}

              <label className="qb-field">
                <span>Email Address</span>
                <div className="login-input-wrap">
                  <Mail size={15} color="#6b7280" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jacob@quotebill.in"
                    required
                  />
                </div>
              </label>

              <label className="qb-field">
                <span>Password</span>
                <div className="login-input-wrap">
                  <Lock size={15} color="#6b7280" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </label>

              <button
                type="submit"
                className="qb-convert-btn"
                style={{ marginTop: 6, padding: '12px 16px', fontSize: 13.5 }}
                disabled={loading}
              >
                <span>{loading ? 'Signing in...' : 'Sign In to Dashboard'}</span>
                <ArrowRight size={15} />
              </button>

              <div className="login-hint">
                Demo: <strong>jacob@quotebill.in</strong> / <strong>password123</strong>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
