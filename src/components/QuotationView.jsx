import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  FileText,
  ArrowRight,
  CheckCircle2,
  Printer,
  Download,
  Receipt,
  ArrowLeft,
  Copy,
  BookmarkPlus,
  Search,
} from 'lucide-react';
import { calcQuotationTotals, formatCurrency } from '../data/store';
import { QuotationIllustration } from './Illustrations';
import ProductAutocomplete from './ProductAutocomplete';
import CustomerAutocomplete from './CustomerAutocomplete';

const EMPTY_FORM = (defaultGst = 18) => ({
  id: `QT-${Math.floor(1042 + Math.random() * 900)}`,
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  title: '',
  date: new Date().toISOString().slice(0, 10),
  validUntil: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
  status: 'Draft',
  taxRate: defaultGst,
  discount: 0,
  notes: '',
  items: [{ id: Date.now(), name: '', qty: 1, price: 0 }],
});

export default function QuotationView({
  quotations,
  products = [],
  customers = [],
  defaultGst = 18,
  onSaveQuotation,
  onDeleteQuotation,
  onConvertToBill,
  onPreviewPdf,
  onQuickSaveProduct,
}) {
  const [form, setForm] = useState(() => EMPTY_FORM(defaultGst));
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFormOpen, setMobileFormOpen] = useState(false);

  const qSearch = searchQuery.trim().toLowerCase();
  const filteredQuotations = quotations.filter((q) => {
    if (!qSearch) return true;
    return (
      q.id.toLowerCase().includes(qSearch) ||
      q.customerName.toLowerCase().includes(qSearch) ||
      q.title.toLowerCase().includes(qSearch)
    );
  });

  const totals = calcQuotationTotals(form);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleSelectQuote = (q) => {
    setForm({ ...q, items: q.items.map((item) => ({ ...item })) });
    setEditingId(q.id);
    setMobileFormOpen(true);
  };

  const handleResetNew = () => {
    setForm(EMPTY_FORM(defaultGst));
    setEditingId(null);
    setMobileFormOpen(true);
  };

  const handleItemChange = (itemId, field, value) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((it) =>
        it.id === itemId
          ? {
              ...it,
              [field]:
                field === 'name'
                  ? value
                  : value === ''
                  ? ''
                  : Number(value),
            }
          : it
      ),
    }));
  };

  const handleAddItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, { id: Date.now(), name: '', qty: 1, price: 0 }],
    }));
  };

  const handleRemoveItem = (itemId) => {
    if (form.items.length === 1) return;
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((it) => it.id !== itemId),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.title.trim()) {
      showToast('Please enter Customer Name and Quotation Title.');
      return;
    }
    onSaveQuotation(form, Boolean(editingId));
    showToast(editingId ? `Updated ${form.id}` : `Created ${form.id}`);
    setEditingId(form.id);
  };

  return (
    <div className="qb-two-col">
      {/* Left: Saved Customer Quotations */}
      <div className="qb-side-col">
        <div className="olympiad-card qb-mini-hero">
          <div className="olympiad-content">
            <h2 className="olympiad-title">
              Customer
              <br />
              Quotations
            </h2>
            <p className="olympiad-desc">
              Create <span className="olympiad-highlight">custom quotes</span> and convert them to bills in one click.
            </p>
            <button
              type="button"
              onClick={handleResetNew}
              className="qb-pill-cta"
            >
              <Plus size={15} strokeWidth={2.4} />
              <span>New Quotation</span>
            </button>
          </div>
          <div className="olympiad-trophy">
            <QuotationIllustration />
          </div>
        </div>

        <div className="qb-list-panel">
          <div className="card-header-row">
            <h3 className="card-header-title">All Quotations ({filteredQuotations.length})</h3>
          </div>

          <div className="qb-search-box" style={{ width: '100%', marginBottom: 10 }}>
            <Search size={14} />
            <input
              type="text"
              placeholder="Search quotes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%' }}
            />
          </div>

          <div className="qb-quote-list">
            {filteredQuotations.map((q) => {
              const { total } = calcQuotationTotals(q);
              const isSelected = editingId === q.id;
              return (
                <div
                  key={q.id}
                  onClick={() => handleSelectQuote(q)}
                  className={`qb-quote-item ${isSelected ? 'is-selected' : ''}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleSelectQuote(q)}
                >
                  <div className="qb-quote-top">
                    <span className="qb-quote-id">{q.id}</span>
                    <span className={`qb-status-badge status-${q.status.toLowerCase()}`}>
                      {q.status}
                    </span>
                  </div>
                  <div className="qb-quote-customer">{q.customerName}</div>
                  <div className="qb-quote-title">{q.title}</div>
                  <div className="qb-quote-bottom">
                    <strong className="qb-quote-amount">{formatCurrency(total)}</strong>
                    <div className="qb-quote-actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="qb-icon-btn"
                        title="Duplicate Quotation"
                        onClick={() => {
                          const copy = {
                            ...q,
                            id: `QT-${Math.floor(1042 + Math.random() * 900)}`,
                            date: new Date().toISOString().slice(0, 10),
                            status: 'Draft',
                            items: (q.items || []).map((it) => ({ ...it })),
                          };
                          onSaveQuotation(copy, false);
                          handleSelectQuote(copy);
                          showToast(`Duplicated as ${copy.id}`);
                        }}
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        type="button"
                        className="qb-icon-btn"
                        title="Convert to Bill"
                        onClick={() => {
                          onConvertToBill(q);
                          showToast(`Converted ${q.id} to Invoice`);
                        }}
                      >
                        <Receipt size={14} />
                      </button>
                      <button
                        type="button"
                        className="qb-icon-btn qb-icon-danger"
                        title="Delete Quotation"
                        onClick={() => {
                          onDeleteQuotation(q.id);
                          if (editingId === q.id) handleResetNew();
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Quotation Builder Form (Full-screen popup on small screens) */}
      <form
        className={`edu-col-center qb-builder-panel ${mobileFormOpen ? 'is-mobile-open' : ''}`}
        onSubmit={handleSubmit}
      >
        <div className="qb-mobile-form-bar">
          <button
            type="button"
            className="qb-mobile-back-btn"
            onClick={() => setMobileFormOpen(false)}
          >
            <ArrowLeft size={16} />
            <span>Back to Quotations</span>
          </button>
          <span className="qb-quote-id">{form.id}</span>
        </div>
        <div className="progress-header">
          <div>
            <h1 className="progress-title">
              {editingId ? `Edit Quotation · ${form.id}` : `Create Quotation · ${form.id}`}
            </h1>
            <p className="qb-subtext">Fill customer details and line items below</p>
          </div>

          <div className="qb-header-actions">
            {toast && (
              <span className="qb-toast">
                <CheckCircle2 size={14} />
                {toast}
              </span>
            )}
            <button
              type="button"
              className="subject-dropdown-btn"
              onClick={() => onPreviewPdf?.(form, false)}
            >
              <Printer size={14} />
              <span>Preview PDF</span>
            </button>
            <button
              type="button"
              className="subject-dropdown-btn"
              onClick={() => onPreviewPdf?.(form, true)}
            >
              <Download size={14} />
              <span>Download PDF</span>
            </button>
            <button type="submit" className="qb-primary-btn">
              <FileText size={14} />
              <span>{editingId ? 'Update Quote' : 'Save Quote'}</span>
            </button>
          </div>
        </div>

        {/* Customer Info Grid */}
        <div className="qb-card-white">
          <div className="qb-form-grid">
            <label className="qb-field">
              <span>Customer Name *</span>
              <CustomerAutocomplete
                value={form.customerName}
                customers={customers}
                placeholder="e.g. Apex Interiors"
                required
                onChangeText={(val) => setForm({ ...form, customerName: val })}
                onSelectCustomer={(c) =>
                  setForm((prev) => ({
                    ...prev,
                    customerName: c.name,
                    customerEmail: c.email || prev.customerEmail,
                    customerPhone: c.phone || prev.customerPhone,
                  }))
                }
              />
            </label>
            <label className="qb-field">
              <span>Quotation Title *</span>
              <input
                type="text"
                placeholder="e.g. Office Workstation Setup"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </label>
            <label className="qb-field">
              <span>Customer Email</span>
              <input
                type="email"
                placeholder="client@company.com"
                value={form.customerEmail}
                onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
              />
            </label>
            <label className="qb-field">
              <span>Phone</span>
              <input
                type="text"
                placeholder="+91 98765 43210"
                value={form.customerPhone}
                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
              />
            </label>
            <label className="qb-field">
              <span>Valid Until</span>
              <input
                type="date"
                value={form.validUntil}
                onChange={(e) => setForm({ ...form, validUntil: e.target.value })}
              />
            </label>
            <label className="qb-field">
              <span>Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Draft">Draft</option>
                <option value="Sent">Sent</option>
                <option value="Approved">Approved</option>
              </select>
            </label>
          </div>
        </div>

        {/* Line Items */}
        <div className="qb-card-white">
          <div className="card-header-row">
            <h3 className="card-header-title">Line Items</h3>
            <button type="button" className="qb-add-item-btn" onClick={handleAddItem}>
              <Plus size={14} />
              <span>Add Item</span>
            </button>
          </div>

          <div className="qb-items-table">
            <div className="qb-items-head">
              <span>Item / Description</span>
              <span>Qty</span>
              <span>Unit Price (₹)</span>
              <span>Total</span>
              <span />
            </div>

            {form.items.map((item) => {
              const isNewProd =
                item.name.trim() &&
                !products.some((p) => p.name.toLowerCase() === item.name.trim().toLowerCase());
              return (
                <div key={item.id} className="qb-item-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <ProductAutocomplete
                      value={item.name}
                      products={products}
                      scope="Quotation"
                      placeholder="Type 1 letter to suggest or enter manually"
                      onChangeText={(val) => handleItemChange(item.id, 'name', val)}
                      onSelectProduct={(prod) => {
                        setForm((prev) => ({
                          ...prev,
                          items: prev.items.map((it) =>
                            it.id === item.id ? { ...it, name: prod.name, price: prod.price } : it
                          ),
                        }));
                      }}
                    />
                    {isNewProd && onQuickSaveProduct && (
                      <button
                        type="button"
                        className="qb-icon-btn"
                        title="Save item to Product Catalog"
                        onClick={() => {
                          onQuickSaveProduct({
                            name: item.name.trim(),
                            price: Number(item.price || 0),
                            scope: 'Quotation',
                          });
                          showToast(`Saved "${item.name.trim()}" to catalog`);
                        }}
                      >
                        <BookmarkPlus size={14} color="#4f46e5" />
                      </button>
                    )}
                  </div>
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => handleItemChange(item.id, 'qty', e.target.value)}
                />
                <input
                  type="number"
                  min="0"
                  value={item.price}
                  onFocus={() => {
                    if (Number(item.price) === 0) handleItemChange(item.id, 'price', '');
                  }}
                  onBlur={() => {
                    if (item.price === '') handleItemChange(item.id, 'price', 0);
                  }}
                  onChange={(e) => handleItemChange(item.id, 'price', e.target.value)}
                />
                <div className="qb-line-total">
                  {formatCurrency((item.qty || 0) * (item.price || 0))}
                </div>
                <button
                  type="button"
                  className="qb-icon-btn qb-icon-danger"
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label="Remove item"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              );
            })}
          </div>
        </div>

        {/* Bottom: Tax/Notes + Orange Summary Card */}
        <div className="qb-bottom-split">
          <div className="qb-card-white qb-tax-box">
            <div className="qb-form-grid-2">
              <label className="qb-field">
                <span>Tax Rate (%)</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={form.taxRate}
                  onFocus={() => {
                    if (Number(form.taxRate) === 0) setForm({ ...form, taxRate: '' });
                  }}
                  onBlur={() => {
                    if (form.taxRate === '') setForm({ ...form, taxRate: 0 });
                  }}
                  onChange={(e) =>
                    setForm({ ...form, taxRate: e.target.value === '' ? '' : Number(e.target.value) })
                  }
                />
              </label>
              <label className="qb-field">
                <span>Discount (₹)</span>
                <input
                  type="number"
                  min="0"
                  value={form.discount}
                  onFocus={() => {
                    if (Number(form.discount) === 0) setForm({ ...form, discount: '' });
                  }}
                  onBlur={() => {
                    if (form.discount === '') setForm({ ...form, discount: 0 });
                  }}
                  onChange={(e) =>
                    setForm({ ...form, discount: e.target.value === '' ? '' : Number(e.target.value) })
                  }
                />
              </label>
            </div>
            <label className="qb-field" style={{ marginTop: 10 }}>
              <span>Terms / Notes</span>
              <textarea
                rows="2"
                placeholder="Payment terms, delivery timeline..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </label>
          </div>

          <div className="activity-card qb-summary-orange">
            <div className="qb-summary-row">
              <span>Subtotal</span>
              <strong>{formatCurrency(totals.subtotal)}</strong>
            </div>
            <div className="qb-summary-row">
              <span>Discount</span>
              <strong>- {formatCurrency(totals.discount)}</strong>
            </div>
            <div className="qb-summary-row">
              <span>Tax ({form.taxRate}%)</span>
              <strong>{formatCurrency(totals.taxAmount)}</strong>
            </div>
            <div className="qb-summary-divider" />
            <div className="qb-summary-grand">
              <span>Grand Total</span>
              <strong>{formatCurrency(totals.total)}</strong>
            </div>
            <button
              type="button"
              className="qb-convert-btn"
              onClick={() => {
                if (!form.customerName.trim() || !form.title.trim()) {
                  showToast('Save customer & title first.');
                  return;
                }
                onSaveQuotation(form, Boolean(editingId));
                onConvertToBill(form);
                showToast(`Converted ${form.id} to Bill!`);
              }}
            >
              <span>Convert to Customer Bill</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
