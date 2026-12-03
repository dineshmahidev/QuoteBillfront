import React, { useState } from 'react';
import {
  CreditCard,
  FileText,
  Search,
  Printer,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
} from 'lucide-react';
import { calcQuotationTotals, formatCurrency, downloadCsv } from '../data/store';
import { HistoryIllustration } from './Illustrations';

export default function HistoryView({
  bills = [],
  quotations = [],
  onPreviewBillPdf,
  onPreviewQuotePdf,
}) {
  const [subTab, setSubTab] = useState('billing');
  const [query, setQuery] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const q = query.trim().toLowerCase();

  const totalBilled = bills.reduce((s, b) => s + Number(b.amount || 0), 0);
  const totalCollected = bills.reduce((s, b) => s + Number(b.paidAmount || 0), 0);
  const totalPending = Math.max(0, totalBilled - totalCollected);
  const totalQuoted = quotations.reduce((s, qt) => s + calcQuotationTotals(qt).total, 0);

  const filteredBills = bills.filter((b) => {
    if (fromDate && b.date < fromDate) return false;
    if (toDate && b.date > toDate) return false;
    return (
      !q ||
      b.id.toLowerCase().includes(q) ||
      b.customerName.toLowerCase().includes(q) ||
      b.title.toLowerCase().includes(q)
    );
  });

  const filteredQuotes = quotations.filter((qt) => {
    if (fromDate && qt.date < fromDate) return false;
    if (toDate && qt.date > toDate) return false;
    return (
      !q ||
      qt.id.toLowerCase().includes(q) ||
      qt.customerName.toLowerCase().includes(q) ||
      qt.title.toLowerCase().includes(q)
    );
  });

  return (
    <div className="qb-two-col">
      {/* Left: History Hero + Stat Cards (matching Billing tab) */}
      <div className="qb-side-col">
        <div className="olympiad-card" style={{ minHeight: 158 }}>
          <div className="olympiad-content">
            <h2 className="olympiad-title">
              Records &amp;
              <br />
              History
            </h2>
            <p className="olympiad-desc">
              Review all <span className="olympiad-highlight">billing</span> and quotation logs in one place.
            </p>
            <div className="qb-pill-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', width: 'fit-content' }}>
              {bills.length + quotations.length} total records
            </div>
          </div>
          <div className="olympiad-trophy">
            <HistoryIllustration />
          </div>
        </div>

        {/* Stat Cards Row 1 (matching BillingView) */}
        <div className="stats-row">
          <div
            className="stat-card stat-lessons"
            style={{ cursor: 'pointer' }}
            onClick={() => setSubTab('billing')}
          >
            <div className="stat-top">
              <span className="stat-icon stat-icon-orange">
                <CreditCard size={13} />
              </span>
              <span className="stat-label">Total Billed</span>
            </div>
            <div className="stat-value" style={{ fontSize: 19 }}>
              {formatCurrency(totalBilled)}
            </div>
          </div>

          <div
            className="stat-card stat-hours"
            style={{ cursor: 'pointer' }}
            onClick={() => setSubTab('quotations')}
          >
            <div className="stat-top">
              <span className="stat-icon stat-icon-purple">
                <FileText size={13} />
              </span>
              <span className="stat-label">Quoted Value</span>
            </div>
            <div className="stat-value" style={{ fontSize: 19 }}>
              {formatCurrency(totalQuoted)}
            </div>
          </div>
        </div>

        {/* Stat Cards Row 2 */}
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
      </div>

      {/* Right: History List with 2 Sub-tabs (Billing | Quotations) */}
      <div className="edu-col-center">
        <div className="progress-header" style={{ flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 className="progress-title">History</h1>
            <p className="qb-subtext">
              Complete record of all customer bills and quotations
            </p>
          </div>

          <div className="hs-controls">
            <div className="hs-subtabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={subTab === 'billing'}
                onClick={() => setSubTab('billing')}
                className={`hs-subtab-btn ${subTab === 'billing' ? 'is-active' : ''}`}
              >
                <CreditCard size={14} />
                <span>Billing ({filteredBills.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={subTab === 'quotations'}
                onClick={() => setSubTab('quotations')}
                className={`hs-subtab-btn ${subTab === 'quotations' ? 'is-active' : ''}`}
              >
                <FileText size={14} />
                <span>Quotations ({filteredQuotes.length})</span>
              </button>
            </div>

            <div className="qb-search-box">
              <Search size={14} />
              <input
                type="text"
                placeholder={`Search ${subTab}...`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="subject-dropdown-btn"
              onClick={() => {
                if (subTab === 'billing') {
                  downloadCsv(
                    'billing-history.csv',
                    ['Invoice ID', 'Customer', 'Title', 'Date', 'Due Date', 'Amount', 'Paid', 'Status', 'Method'],
                    filteredBills.map((b) => [
                      b.id,
                      b.customerName,
                      b.title,
                      b.date,
                      b.dueDate,
                      b.amount,
                      b.paidAmount,
                      b.status,
                      b.method,
                    ])
                  );
                } else {
                  downloadCsv(
                    'quotation-history.csv',
                    ['Quote ID', 'Customer', 'Title', 'Date', 'Valid Until', 'GST %', 'Total', 'Status'],
                    filteredQuotes.map((qt) => [
                      qt.id,
                      qt.customerName,
                      qt.title,
                      qt.date,
                      qt.validUntil,
                      qt.taxRate,
                      calcQuotationTotals(qt).total,
                      qt.status,
                    ])
                  );
                }
              }}
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Date Duration Filter */}
        <div className="date-filter-row">
          <label className="date-filter-field">
            <span>From</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </label>
          <label className="date-filter-field">
            <span>To</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </label>
          {(fromDate || toDate) && (
            <button
              type="button"
              className="date-clear-btn"
              onClick={() => {
                setFromDate('');
                setToDate('');
              }}
            >
              Clear
            </button>
          )}
        </div>

        {/* Tab 1: Billing History */}
        {subTab === 'billing' && (
          <div className="qb-bill-list">
            {filteredBills.length === 0 ? (
              <div className="qb-card-white" style={{ textAlign: 'center', color: '#6b7280', padding: 32 }}>
                No billing history found.
              </div>
            ) : (
              filteredBills.map((bill) => (
                <div key={bill.id} className="qb-bill-card">
                  <div className="qb-bill-main">
                    <div className="qb-bill-icon">
                      {bill.status === 'Paid' ? (
                        <CheckCircle2 size={18} color="#16a34a" />
                      ) : bill.status === 'Overdue' ? (
                        <AlertCircle size={18} color="#ef4444" />
                      ) : (
                        <Clock size={18} color="#ea580c" />
                      )}
                    </div>
                    <div>
                      <div className="qb-bill-title-row">
                        <span className="qb-quote-id">{bill.id}</span>
                        <span className="qb-bill-customer">{bill.customerName}</span>
                        <span className={`qb-status-badge status-${bill.status.toLowerCase()}`}>
                          {bill.status}
                        </span>
                      </div>
                      <div className="qb-bill-meta">
                        {bill.title} · Date: {bill.date} · Due: {bill.dueDate} · Method: {bill.method}
                      </div>
                    </div>
                  </div>

                  <div className="qb-bill-right">
                    <div className="qb-bill-amounts">
                      <div className="qb-bill-total">{formatCurrency(bill.amount)}</div>
                      <div className="qb-bill-paid">Paid: {formatCurrency(bill.paidAmount)}</div>
                    </div>
                    <button
                      type="button"
                      className="qb-icon-btn"
                      title="Preview Billing PDF"
                      onClick={() => onPreviewBillPdf?.(bill)}
                    >
                      <Printer size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Quotation History */}
        {subTab === 'quotations' && (
          <div className="qb-bill-list">
            {filteredQuotes.length === 0 ? (
              <div className="qb-card-white" style={{ textAlign: 'center', color: '#6b7280', padding: 32 }}>
                No quotation history found.
              </div>
            ) : (
              filteredQuotes.map((qt) => {
                const { total } = calcQuotationTotals(qt);
                return (
                  <div key={qt.id} className="qb-bill-card">
                    <div className="qb-bill-main">
                      <div className="qb-bill-icon" style={{ background: '#EEF0FF' }}>
                        <FileText size={18} color="#7479EC" />
                      </div>
                      <div>
                        <div className="qb-bill-title-row">
                          <span className="qb-quote-id">{qt.id}</span>
                          <span className="qb-bill-customer">{qt.customerName}</span>
                          <span className={`qb-status-badge status-${qt.status.toLowerCase()}`}>
                            {qt.status}
                          </span>
                        </div>
                        <div className="qb-bill-meta">
                          {qt.title} · Date: {qt.date} · Valid Until: {qt.validUntil} · Items:{' '}
                          {(qt.items || []).length}
                        </div>
                      </div>
                    </div>

                    <div className="qb-bill-right">
                      <div className="qb-bill-amounts">
                        <div className="qb-bill-total">{formatCurrency(total)}</div>
                        <div className="qb-bill-paid">GST {qt.taxRate}%</div>
                      </div>
                      <button
                        type="button"
                        className="qb-icon-btn"
                        title="Preview Quotation PDF"
                        onClick={() => onPreviewQuotePdf?.(qt)}
                      >
                        <Printer size={14} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
