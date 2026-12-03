import React, { useState } from 'react';
import {
  Building2,
  Upload,
  Trash2,
  CheckCircle2,
  FileText,
  Receipt,
  Eye,
  Save,
} from 'lucide-react';
import {
  QUOTATION_TEMPLATES,
  BILLING_TEMPLATES,
  INITIAL_QUOTATIONS,
  INITIAL_BILLS,
} from '../data/store';
import { SettingsIllustration } from './Illustrations';

export default function SettingsView({ settings, onSaveSettings, onPreviewSample }) {
  const [form, setForm] = useState(() => ({ ...settings }));
  const [savedToast, setSavedToast] = useState(false);

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, companyLogo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(form);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <form className="qb-two-col" onSubmit={handleSubmit}>
      {/* Left: Company Profile, Logo, GST & Contact Details */}
      <div className="qb-side-col">
        <div className="olympiad-card qb-mini-hero">
          <div className="olympiad-content">
            <h2 className="olympiad-title">
              Company &amp; PDF
              <br />
              Settings
            </h2>
            <p className="olympiad-desc">
              Configure <span className="olympiad-highlight">logo, GST &amp; templates</span> for all quotations and bills.
            </p>
          </div>
          <div className="olympiad-trophy">
            <SettingsIllustration />
          </div>
        </div>

        <div className="qb-card-white">
          <div className="card-header-row">
            <h3 className="card-header-title">Company Logo / Pic</h3>
            {form.companyLogo && (
              <button
                type="button"
                className="qb-icon-btn qb-icon-danger"
                title="Remove logo"
                onClick={() => setForm({ ...form, companyLogo: '' })}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          <div className="st-logo-row">
            <div className="st-logo-preview">
              {form.companyLogo ? (
                <img src={form.companyLogo} alt="Company Logo" />
              ) : (
                <Building2 size={26} color="#8489F5" />
              )}
            </div>
            <label className="st-upload-btn">
              <Upload size={14} />
              <span>{form.companyLogo ? 'Change Logo' : 'Upload Company Pic'}</span>
              <input type="file" accept="image/*" hidden onChange={handleLogoUpload} />
            </label>
          </div>
        </div>

        <div className="qb-card-white qb-stack-fields">
          <h3 className="card-header-title" style={{ marginBottom: 4 }}>
            Business &amp; GST Details
          </h3>
          <label className="qb-field">
            <span>Company Name</span>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              placeholder="Your Company Name"
            />
          </label>
          <div className="qb-form-grid-2">
            <label className="qb-field">
              <span>GST Number (GSTIN)</span>
              <input
                type="text"
                value={form.gstNumber}
                onChange={(e) => setForm({ ...form, gstNumber: e.target.value.toUpperCase() })}
                placeholder="33AABCU9603R1ZM"
              />
            </label>
            <label className="qb-field">
              <span>Default GST (%)</span>
              <input
                type="number"
                min="0"
                max="100"
                value={form.gstPercentage}
                onFocus={() => {
                  if (Number(form.gstPercentage) === 0) setForm({ ...form, gstPercentage: '' });
                }}
                onBlur={() => {
                  if (form.gstPercentage === '') setForm({ ...form, gstPercentage: 0 });
                }}
                onChange={(e) =>
                  setForm({
                    ...form,
                    gstPercentage: e.target.value === '' ? '' : Number(e.target.value),
                  })
                }
              />
            </label>
          </div>
          <label className="qb-field">
            <span>Company Address</span>
            <textarea
              rows="2"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Street, City, State, PIN"
            />
          </label>
        </div>

        <div className="qb-card-white qb-stack-fields">
          <h3 className="card-header-title" style={{ marginBottom: 4 }}>
            Contact Details (Shown on PDF)
          </h3>
          <div className="qb-form-grid-2">
            <label className="qb-field">
              <span>Phone</span>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </label>
            <label className="qb-field">
              <span>Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
          </div>
          <label className="qb-field">
            <span>Website</span>
            <input
              type="text"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </label>
          <label className="qb-field">
            <span>PDF Footer / Terms Note</span>
            <input
              type="text"
              value={form.footerNote}
              onChange={(e) => setForm({ ...form, footerNote: e.target.value })}
            />
          </label>
        </div>
      </div>

      {/* Right: 5 Quotation Templates + 5 Billing Templates */}
      <div className="edu-col-center qb-builder-panel">
        <div className="progress-header" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="progress-title">Prebuilt PDF Templates</h1>
            <p className="qb-subtext">
              Choose from 5 Quotation PDF templates and 5 Billing PDF templates
            </p>
          </div>

          <div className="qb-header-actions">
            {savedToast && (
              <span className="qb-toast">
                <CheckCircle2 size={14} />
                Settings Saved!
              </span>
            )}
            <button type="submit" className="qb-primary-btn">
              <Save size={14} />
              <span>Save Settings</span>
            </button>
          </div>
        </div>

        {/* 5 Quotation Templates */}
        <div className="qb-card-white">
          <div className="card-header-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileText size={16} color="#8489F5" />
              <h3 className="card-header-title">Quotation PDF Templates (5)</h3>
            </div>
            <button
              type="button"
              className="qb-add-item-btn"
              onClick={() =>
                onPreviewSample({
                  type: 'quotation',
                  data: INITIAL_QUOTATIONS[0],
                  settings: form,
                })
              }
            >
              <Eye size={13} />
              <span>Preview Quotation PDF</span>
            </button>
          </div>

          <div className="st-template-grid">
            {QUOTATION_TEMPLATES.map((tpl) => {
              const active = form.quotationTemplate === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setForm({ ...form, quotationTemplate: tpl.id })}
                  className={`st-tpl-card ${active ? 'is-selected' : ''}`}
                >
                  <div className="st-tpl-preview" style={{ background: tpl.bg }}>
                    <div className="st-tpl-head" style={{ background: tpl.headerBg }}>
                      <span className="st-tpl-dot" style={{ background: tpl.accent }} />
                      <span className="st-tpl-line" style={{ background: tpl.accent, opacity: 0.45 }} />
                    </div>
                    <div className="st-tpl-body">
                      <span className="st-tpl-bar" />
                      <span className="st-tpl-bar short" />
                      <span className="st-tpl-pill" style={{ background: tpl.accent }} />
                    </div>
                  </div>
                  <div className="st-tpl-name">{tpl.name}</div>
                  <div className="st-tpl-badge">{tpl.badge}</div>
                  {active && (
                    <span className="st-tpl-check">
                      <CheckCircle2 size={14} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Billing Templates */}
        <div className="qb-card-white">
          <div className="card-header-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Receipt size={16} color="#EA580C" />
              <h3 className="card-header-title">Billing / Invoice PDF Templates (5)</h3>
            </div>
            <button
              type="button"
              className="qb-add-item-btn"
              style={{ background: '#FFF1E6', color: '#EA580C' }}
              onClick={() =>
                onPreviewSample({
                  type: 'billing',
                  data: INITIAL_BILLS[0],
                  settings: form,
                })
              }
            >
              <Eye size={13} />
              <span>Preview Billing PDF</span>
            </button>
          </div>

          <div className="st-template-grid">
            {BILLING_TEMPLATES.map((tpl) => {
              const active = form.billingTemplate === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setForm({ ...form, billingTemplate: tpl.id })}
                  className={`st-tpl-card ${active ? 'is-selected' : ''}`}
                >
                  <div className="st-tpl-preview" style={{ background: tpl.bg }}>
                    <div className="st-tpl-head" style={{ background: tpl.headerBg }}>
                      <span className="st-tpl-dot" style={{ background: tpl.accent }} />
                      <span className="st-tpl-line" style={{ background: tpl.accent, opacity: 0.45 }} />
                    </div>
                    <div className="st-tpl-body">
                      <span className="st-tpl-bar" />
                      <span className="st-tpl-bar short" />
                      <span className="st-tpl-pill" style={{ background: tpl.accent }} />
                    </div>
                  </div>
                  <div className="st-tpl-name">{tpl.name}</div>
                  <div className="st-tpl-badge">{tpl.badge}</div>
                  {active && (
                    <span className="st-tpl-check">
                      <CheckCircle2 size={14} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </form>
  );
}
