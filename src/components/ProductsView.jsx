import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Search, ArrowLeft, Package, Tag } from 'lucide-react';
import { formatCurrency } from '../data/store';
import { ProductsIllustration } from './Illustrations';

const EMPTY_PROD = {
  name: '',
  price: '',
  scope: 'Both',
};

export default function ProductsView({
  products = [],
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
  onBack,
}) {
  const [form, setForm] = useState(EMPTY_PROD);
  const [editingId, setEditingId] = useState(null);
  const [scopeFilter, setScopeFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = products.filter((p) => {
    const matchesScope =
      scopeFilter === 'All' || p.scope === scopeFilter || p.scope === 'Both';
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || p.name.toLowerCase().includes(q);
    return matchesScope && matchesQuery;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.price === '') return;
    if (editingId) {
      onUpdateProduct(editingId, {
        name: form.name.trim(),
        price: Number(form.price),
        scope: form.scope,
      });
      setEditingId(null);
    } else {
      onCreateProduct({
        name: form.name.trim(),
        price: Number(form.price),
        scope: form.scope,
      });
    }
    setForm(EMPTY_PROD);
  };

  return (
    <div className="qb-two-col">
      {/* Left: Hero + Add/Edit Product Form */}
      <div className="qb-side-col">
        <div className="olympiad-card qb-mini-hero">
          <div className="olympiad-content">
            <h2 className="olympiad-title">
              Product &amp;
              <br />
              Price Catalog
            </h2>
            <p className="olympiad-desc">
              Save reusable <span className="olympiad-highlight">products &amp; prices</span> for 1-letter autosuggest in Billing &amp; Quotations.
            </p>
            <button type="button" onClick={onBack} className="qb-pill-cta">
              <ArrowLeft size={14} />
              <span>Back to Dashboard</span>
            </button>
          </div>
          <div className="olympiad-trophy">
            <ProductsIllustration />
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card stat-lessons">
            <div className="stat-top">
              <span className="stat-icon stat-icon-orange">
                <Package size={13} />
              </span>
              <span className="stat-label">Quotation Items</span>
            </div>
            <div className="stat-value">
              {products.filter((p) => p.scope === 'Quotation' || p.scope === 'Both').length}
            </div>
          </div>

          <div className="stat-card stat-hours">
            <div className="stat-top">
              <span className="stat-icon stat-icon-purple">
                <Tag size={13} />
              </span>
              <span className="stat-label">Billing Items</span>
            </div>
            <div className="stat-value">
              {products.filter((p) => p.scope === 'Billing' || p.scope === 'Both').length}
            </div>
          </div>
        </div>

        <form className="qb-card-white qb-stack-fields" onSubmit={handleSubmit}>
          <div className="card-header-row">
            <h3 className="card-header-title">
              {editingId ? 'Edit Prebuilt Item' : 'Add Prebuilt Item'}
            </h3>
            {editingId && (
              <button
                type="button"
                className="qb-add-item-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY_PROD);
                }}
              >
                Cancel
              </button>
            )}
          </div>

          <label className="qb-field">
            <span>Product / Service Name *</span>
            <input
              type="text"
              placeholder="e.g. Executive Desk Unit"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>

          <div className="qb-form-grid-2">
            <label className="qb-field">
              <span>Unit Price (₹) *</span>
              <input
                type="number"
                min="0"
                placeholder="8500"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </label>
            <label className="qb-field">
              <span>Use In</span>
              <select
                value={form.scope}
                onChange={(e) => setForm({ ...form, scope: e.target.value })}
              >
                <option value="Both">Both (Billing &amp; Quote)</option>
                <option value="Quotation">Quotation Only</option>
                <option value="Billing">Billing Only</option>
              </select>
            </label>
          </div>

          <button type="submit" className="qb-primary-btn" style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={14} />
            <span>{editingId ? 'Update Item' : 'Save Item'}</span>
          </button>
        </form>
      </div>

      {/* Right: Prebuilt Products List */}
      <div className="edu-col-center">
        <div className="progress-header" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="progress-title">Prebuilt Products ({filtered.length})</h1>
            <p className="qb-subtext">Type 1 letter in Billing or Quotation to auto-pick these items</p>
          </div>

          <div className="qb-search-box">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="subject-pills-row" style={{ maxWidth: 360 }}>
          {['All', 'Quotation', 'Billing'].map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScopeFilter(sc)}
              className={`subject-pill ${scopeFilter === sc ? 'is-active' : ''}`}
            >
              {sc}
            </button>
          ))}
        </div>

        <div className="qb-bill-list">
          {filtered.map((p) => (
            <div key={p.id} className="qb-bill-card">
              <div className="qb-bill-main">
                <div className="qb-bill-icon" style={{ background: '#EEF0FF' }}>
                  <Package size={18} color="#7479EC" />
                </div>
                <div>
                  <div className="qb-bill-title-row">
                    <span className="qb-bill-customer">{p.name}</span>
                    <span className="qb-quote-id">{p.scope}</span>
                  </div>
                  <div className="qb-bill-meta">
                    Auto-suggested on 1-letter match
                  </div>
                </div>
              </div>

              <div className="qb-bill-right">
                <div className="qb-bill-total">{formatCurrency(p.price)}</div>
                <div className="qb-bill-actions">
                  <button
                    type="button"
                    className="qb-icon-btn"
                    title="Edit Product"
                    onClick={() => {
                      setEditingId(p.id);
                      setForm({ name: p.name, price: p.price, scope: p.scope });
                    }}
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    type="button"
                    className="qb-icon-btn qb-icon-danger"
                    title="Delete Product"
                    onClick={() => onDeleteProduct(p.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
