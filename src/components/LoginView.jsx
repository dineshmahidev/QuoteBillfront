import React, { useState } from 'react';
import {
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import { CubeLogo, BillingIllustration, QuotationIllustration } from './Illustrations';

export default function LoginView({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
          <div className="login-header-pill">
            <ShieldCheck size={14} color="#8F94FB" />
            <span>Secure Workspace</span>
          </div>
        </header>

        <div className="edu-workspace login-workspace">
          <div className="login-split-shell">
            {/* Left Showcase Panel */}
            <div className="login-showcase-card">
              <div className="login-showcase-top">
                <span className="login-badge">Quotation &amp; Billing Suite</span>
                <h1 className="login-showcase-title">
                  Smart Quotes.
                  <br />
                  Effortless Billing.
                </h1>
                <p className="login-showcase-sub">
                  Create customer quotations, track invoice payments, and export branded GST PDFs in seconds.
                </p>
              </div>

              <div className="login-showcase-art">
                <QuotationIllustration />
                <BillingIllustration />
              </div>

              <div className="login-feature-list">
                <div className="login-feature-item">
                  <span className="login-feature-icon">
                    <FileText size={15} />
                  </span>
                  <span>1-click Quotation to Invoice conversion</span>
                </div>
                <div className="login-feature-item">
                  <span className="login-feature-icon">
                    <CreditCard size={15} />
                  </span>
                  <span>Real-time payment &amp; balance tracking</span>
                </div>
              </div>
            </div>

            {/* Right Sign In Panel */}
            <div className="login-form-panel">
              <div className="login-form-header">
                <h2>Sign in</h2>
                <p>Enter your account credentials to continue to your dashboard.</p>
              </div>

              <form className="login-form-stack" onSubmit={handleSubmit}>
                {error && <div className="login-error">{error}</div>}

                <label className="qb-field">
                  <span>Email Address</span>
                  <div className="login-input-wrap">
                    <Mail size={16} color="#6b7280" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                </label>

                <label className="qb-field">
                  <span>Password</span>
                  <div className="login-input-wrap">
                    <Lock size={16} color="#6b7280" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      className="login-eye-btn"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </label>

                <button
                  type="submit"
                  className="login-submit-btn"
                  disabled={loading}
                >
                  <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
