import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Receipt,
  CheckCircle2,
  Printer,
  Download,
  Clock,
  ArrowLeft,
  BookmarkPlus,
  Search,
} from 'lucide-react';
import { calcQuotationTotals, formatCurrency } from '../data/store';
import { BillingIllustration } from './Illustrations';
import ProductAutocomplete from './ProductAutocomplete';
import CustomerAutocomplete from './CustomerAutocomplete';

const EMPTY_BILL = (defaultGst = 18) => ({
  id: `INV-${Math.floor(2086 + Math.random() * 900)}`,
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  quotationId: 'Direct',
  title: '',
  date: new Date().toISOString().slice(0, 10),
  dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
  status: 'Pending',
  method: 'UPI / Bank Transfer',
  taxRate: defaultGst,
  discount: 0,
  paidAmount: 0,
  notes: '',
  items: [{ id: Date.now(), name: '', qty: 1, price: 0 }],
});

export default function BillingView({
  bills = [],
  products = [],
  customers = [],
  defaultGst = 18,
  onSaveBill,
  onMarkPaid,
  onDeleteBill,
  onPreviewPdf,
  onQuickSaveProduct,
}) {
  const [form, setForm] = useState(() => EMPTY_BILL(defaultGst));
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState('');
  const [mobileFormOpen, setMobileFormOpen] = useState(false);

  const totals = calcQuotationTotals(form);
  const totalBilled = bills.reduce((s, b) => s + Number(b.amount || 0), 0);
  const totalCollected = bills.reduce((s, b) => s + Number(b.paidAmount || 0), 0);
  const totalPending = Math.max(0, totalBilled - totalCollected);

  const bSearch = searchQuery.trim().toLowerCase();
  const filteredBills = bills.filter((b) => {
    if (filter !== 'All' && b.status !== filter) return false;
    if (
      bSearch &&
      !b.id.toLowerCase().includes(bSearch) &&
      !b.customerName.toLowerCase().includes(bSearch) &&
      !b.title.toLowerCase().includes(bSearch)
    ) {
      return false;
    }
    return true;
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleSelectBill = (b) => {
    const items =
      b.items && b.items.length > 0
        ? b.items.map((it) => ({ ...it }))
        : [{ id: Date.now(), name: b.title || 'Invoice Item', qty: 1, price: Number(b.amount || 0) }];
    setForm({
      ...EMPTY_BILL(defaultGst),
      ...b,
      taxRate: b.taxRate ?? (b.items && b.items.length > 0 ? defaultGst : 0),
      discount: b.discount ?? 0,
      items,
    });
    setEditingId(b.id);
    setMobileFormOpen(true);
  };

  const handleResetNew = () => {
    setForm(EMPTY_BILL(defaultGst));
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

  const buildBillPayload = (overrideStatus) => {
    const status = overrideStatus || form.status;
    const amount = totals.total;
    const paidAmount =
      status === 'Paid'
        ? amount
        : Math.min(amount, Math.max(0, Number(form.paidAmount || 0)));
    return {
      ...form,
      status,
      amount,
      paidAmount,
    };
  };

  const balanceDue = Math.max(0, totals.total - (form.status === 'Paid' ? totals.total : Number(form.paidAmount || 0)));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.title.trim()) {
      showToast('Please enter Customer Name and Invoice Title.');
      return;
    }
    const payload = buildBillPayload();
    onSaveBill(payload, Boolean(editingId));
    showToast(editingId ? `Updated ${payload.id}` : `Created ${payload.id}`);
    setEditingId(payload.id);
  };

  return (
    <div className="qb-two-col">
      {/* Left: Billing Hero + Stat Cards + Saved Bills List */}
      <div className="qb-side-col">
        <div className="olympiad-card qb-mini-hero">
          <div className="olympiad-content">
            <h2 className="olympiad-title">
              Customer
              <br />
              Billing
            </h2>
            <p className="olympiad-desc">
              Create <span className="olympiad-highlight">invoices</span>, track payments, and export PDFs.
            </p>
            <button
              type="button"
              onClick={handleResetNew}
              className="qb-pill-cta"
            >
              <Plus size={15} strokeWidth={2.4} />
              <span>New Bill</span>
            </button>
          </div>
          <div className="olympiad-trophy">
            <BillingIllustration />
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card stat-lessons">
            <div className="stat-top">
              <span className="stat-icon stat-icon-orange">
                <Clock size={13} />
              </span>
              <span className="stat-label">Pending</span>
            </div>
            <div className="stat-value" style={{ fontSize: 19 }}>
              {formatCurrency(totalPending)}
            </div>
          </div>

          <div className="stat-card stat-hours">
            <div className="stat-top">
              <span className="stat-icon stat-icon-purple">
                <CheckCircle2 size={13} />
              </span>
              <span className="stat-label">Collected</span>
            </div>
            <div className="stat-value" style={{ fontSize: 19 }}>
              {formatCurrency(totalCollected)}
            </div>
          </div>
        </div>

        <div className="qb-list-panel">
          <div className="card-header-row">
            <h3 className="card-header-title">All Bills ({filteredBills.length})</h3>
          </div>

          <div className="subject-pills-row" style={{ marginBottom: 8 }}>
            {['All', 'Paid', 'Pending', 'Overdue'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`subject-pill ${filter === st ? 'is-active' : ''}`}
                style={{ padding: '5px 7px', fontSize: 10.5 }}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="qb-search-box" style={{ width: '100%', marginBottom: 10 }}>
            <Search size={14} />
            <input
              type="text"
              placeholder="Search bills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%' }}
            />
          </div>

          <div className="qb-quote-list">
            {filteredBills.map((b) => {
              const isSelected = editingId === b.id;
              return (
                <div
                  key={b.id}
                  onClick={() => handleSelectBill(b)}
                  className={`qb-quote-item ${isSelected ? 'is-selected' : ''}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleSelectBill(b)}
                >
                  <div className="qb-quote-top">
                    <span className="qb-quote-id">{b.id}</span>
                    <span className={`qb-status-badge status-${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </div>
                  <div className="qb-quote-customer">{b.customerName}</div>
                  <div className="qb-quote-title">{b.title}</div>
                  <div className="qb-quote-bottom">
                    <strong className="qb-quote-amount">{formatCurrency(b.amount)}</strong>
                    <div className="qb-quote-actions" onClick={(e) => e.stopPropagation()}>
                      {b.status !== 'Paid' && (
                        <button
                          type="button"
                          className="qb-icon-btn"
                          title="Mark Paid"
                          onClick={() => onMarkPaid(b.id)}
                        >
                          <CheckCircle2 size={14} color="#16a34a" />
                        </button>
                      )}
                      <button
                        type="button"
                        className="qb-icon-btn"
                        title="Preview Billing PDF"
                        onClick={() => onPreviewPdf?.(b)}
                      >
                        <Printer size={14} />
                      </button>
                      <button
                        type="button"
                        className="qb-icon-btn qb-icon-danger"
                        title="Delete Bill"
                        onClick={() => {
                          onDeleteBill(b.id);
                          if (editingId === b.id) handleResetNew();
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

      {/* Right: Billing Builder Form (Full-screen popup on small screens) */}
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
            <span>Back to Bills</span>
          </button>
          <span className="qb-quote-id">{form.id}</span>
        </div>
        <div className="progress-header">
          <div>
            <h1 className="progress-title">
              {editingId ? `Edit Bill · ${form.id}` : `Create Bill · ${form.id}`}
            </h1>
            <p className="qb-subtext">Fill customer details and billing items below</p>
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
              onClick={() => onPreviewPdf?.(buildBillPayload(), false)}
            >
              <Printer size={14} />
              <span>Preview PDF</span>
            </button>
            <button
              type="button"
              className="subject-dropdown-btn"
              onClick={() => onPreviewPdf?.(buildBillPayload(), true)}
            >
              <Download size={14} />
              <span>Download PDF</span>
            </button>
            <button type="submit" className="qb-primary-btn">
              <Receipt size={14} />
              <span>{editingId ? 'Update Bill' : 'Save Bill'}</span>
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
                placeholder="e.g. GreenLeaf Studio"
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
              <span>Invoice Title *</span>
              <input
                type="text"
                placeholder="e.g. Monthly Retainer"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </label>
            <label className="qb-field">
              <span>Customer Email</span>
              <input
                type="email"
                placeholder="accounts@company.com"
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
              <span>Due Date</span>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              />
            </label>
            <label className="qb-field">
              <span>Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
                <option value="Overdue">Overdue</option>
              </select>
            </label>
          </div>
        </div>

        {/* Line Items with 1-letter ProductAutocomplete */}
        <div className="qb-card-white">
          <div className="card-header-row">
            <h3 className="card-header-title">Billing Line Items</h3>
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
                      scope="Billing"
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
                            scope: 'Billing',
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

        {/* Bottom: Tax/Method/Notes + Orange Summary Card */}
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
            <div className="qb-form-grid-2" style={{ marginTop: 10 }}>
              <label className="qb-field">
                <span>Payment Method</span>
                <select
                  value={form.method}
                  onChange={(e) => setForm({ ...form, method: e.target.value })}
                >
                  <option value="UPI / Bank Transfer">UPI / Bank Transfer</option>
                  <option value="Card">Card</option>
                  <option value="Cash">Cash</option>
                  <option value="Pending">Pending</option>
                </select>
              </label>
              <label className="qb-field">
                <span>Paid Amount (₹)</span>
                <input
                  type="number"
                  min="0"
                  max={totals.total}
                  value={form.status === 'Paid' ? totals.total : form.paidAmount}
                  disabled={form.status === 'Paid'}
                  onFocus={() => {
                    if (Number(form.paidAmount) === 0) setForm({ ...form, paidAmount: '' });
                  }}
                  onBlur={() => {
                    if (form.paidAmount === '') setForm({ ...form, paidAmount: 0 });
                  }}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paidAmount: e.target.value === '' ? '' : Number(e.target.value),
                    })
                  }
                />
              </label>
            </div>
            <label className="qb-field" style={{ marginTop: 10 }}>
              <span>Notes</span>
              <textarea
                rows="2"
                placeholder="Payment instructions or remarks..."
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
            <div className="qb-summary-row" style={{ marginTop: 2 }}>
              <span>Balance Due</span>
              <strong>{formatCurrency(balanceDue)}</strong>
            </div>
            <button
              type="button"
              className="qb-convert-btn"
              onClick={() => {
                if (!form.customerName.trim() || !form.title.trim()) {
                  showToast('Enter customer & title first.');
                  return;
                }
                const paidBill = buildBillPayload('Paid');
                setForm(paidBill);
                onSaveBill(paidBill, Boolean(editingId));
                setEditingId(paidBill.id);
                showToast(`Saved & marked ${paidBill.id} as Paid!`);
              }}
            >
              <CheckCircle2 size={15} />
              <span>Save &amp; Mark Paid</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
