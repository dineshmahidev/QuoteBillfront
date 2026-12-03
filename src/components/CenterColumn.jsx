import React, { useState } from 'react';
import {
  ChevronDown,
  BarChart2,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  LayoutGrid,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { calcQuotationTotals, formatCurrency } from '../data/store';

const CHART_DATA = {
  Weekly: {
    bars: [
      { day: 'Mon', value: 39, heightPct: 78, variant: 'two-tone' },
      { day: 'Tue', value: 14, heightPct: 30, variant: 'solid' },
      { day: 'Wed', value: 48, heightPct: 96, variant: 'striped' },
      { day: 'Thu', value: 24, heightPct: 48, variant: 'two-tone-short' },
      { day: 'Fri', value: 22, heightPct: 72, variant: 'two-tone' },
    ],
  },
  Month: {
    bars: [
      { day: 'Mon', value: 52, heightPct: 72, variant: 'two-tone' },
      { day: 'Tue', value: 38, heightPct: 56, variant: 'solid' },
      { day: 'Wed', value: 68, heightPct: 95, variant: 'striped' },
      { day: 'Thu', value: 44, heightPct: 64, variant: 'two-tone-short' },
      { day: 'Fri', value: 58, heightPct: 82, variant: 'two-tone' },
    ],
  },
};

export default function CenterColumn({
  timeframe,
  setTimeframe,
  selectedFilter,
  onSelectFilter,
  quotations = [],
  bills = [],
  trashedQuotes = [],
  trashedBills = [],
  onRestoreQuote,
  onForceDeleteQuote,
  onRestoreBill,
  onForceDeleteBill,
  onNavigate,
}) {
  const [dashTab, setDashTab] = useState('recent'); // recent | drafts | trash
  const data = CHART_DATA[timeframe] || CHART_DATA.Weekly;
  const filters = ['All', 'Paid', 'Pending', 'Overdue'];

  const cycleFilter = () => {
    const idx = filters.indexOf(selectedFilter);
    const next = filters[(idx + 1) % filters.length];
    onSelectFilter(next);
  };

  const visibleBills = bills
    .filter((b) => selectedFilter === 'All' || b.status === selectedFilter)
    .slice(0, 3);

  const draftQuotes = quotations.filter((q) => q.status === 'Draft');
  const trashCount = trashedQuotes.length + trashedBills.length;

  return (
    <div className="edu-col-center">
      {/* Header */}
      <div className="progress-header">
        <h1 className="progress-title">Billing &amp; Quotes</h1>
        <button type="button" className="subject-dropdown-btn" onClick={cycleFilter}>
          <span className="subject-dropdown-icon">
            <LayoutGrid size={12} strokeWidth={2.2} />
          </span>
          <span>{selectedFilter === 'All' ? 'All status' : selectedFilter}</span>
          <ChevronDown size={14} strokeWidth={2.2} />
        </button>
      </div>

      {/* Orange Activity Chart Card */}
      <div className="activity-card">
        <svg className="activity-ribbon" viewBox="0 0 360 220" fill="none">
          <path
            d="M190 120C220 85 265 72 280 98C295 124 252 155 215 142C180 129 195 75 245 55"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>

        <div className="activity-top">
          <span className="activity-chart-badge">
            <BarChart2 size={16} strokeWidth={2.2} />
          </span>

          <div className="timeframe-toggle" role="tablist">
            {['Weekly', 'Month'].map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={timeframe === tab}
                onClick={() => setTimeframe(tab)}
                className={`timeframe-btn ${timeframe === tab ? 'is-active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Numbers */}
        <div className="activity-metrics">
          <div className="activity-metric">
            <span className="activity-num">{quotations.length}</span>
            <span className="activity-unit">quotes</span>
          </div>
          <div className="activity-divider" />
          <div className="activity-metric">
            <span className="activity-num">{bills.length}</span>
            <span className="activity-unit">bills</span>
          </div>
        </div>

        {/* 5-Day Capsule Bar Chart */}
        <div className="bar-chart">
          {data.bars.map((bar) => (
            <div key={bar.day} className="bar-col">
              <div className="bar-track">
                <div
                  className={`bar-pill bar-${bar.variant}`}
                  style={{ height: `${bar.heightPct}%` }}
                >
                  <div className="bar-cap">{bar.value}</div>
                  {bar.variant === 'striped' && <div className="bar-striped-body bar-stripes" />}
                  {bar.variant === 'two-tone' && (
                    <>
                      <div className="bar-mid-tone" />
                      <div className="bar-low-tone" />
                    </>
                  )}
                  {bar.variant === 'two-tone-short' && <div className="bar-low-tone" />}
                </div>
              </div>
              <span className="bar-day">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dashboard Switcher: Recent | Drafts | Recycle Bin */}
      <div className="hs-subtabs" style={{ width: '100%', justifyContent: 'space-between' }}>
        <button
          type="button"
          className={`hs-subtab-btn ${dashTab === 'recent' ? 'is-active' : ''}`}
          style={{ flex: 1, justifyContent: 'center' }}
          onClick={() => setDashTab('recent')}
        >
          <span>Recent ({visibleBills.length})</span>
        </button>
        <button
          type="button"
          className={`hs-subtab-btn ${dashTab === 'drafts' ? 'is-active' : ''}`}
          style={{ flex: 1, justifyContent: 'center' }}
          onClick={() => setDashTab('drafts')}
        >
          <span>Drafts ({draftQuotes.length})</span>
        </button>
        <button
          type="button"
          className={`hs-subtab-btn ${dashTab === 'trash' ? 'is-active' : ''}`}
          style={{ flex: 1, justifyContent: 'center' }}
          onClick={() => setDashTab('trash')}
        >
          <span>Recycle Bin ({trashCount})</span>
        </button>
      </div>

      {/* List Content */}
      <div className="lesson-list">
        {dashTab === 'recent' &&
          (visibleBills.length === 0 ? (
            <div className="lesson-item" style={{ justifyContent: 'center', color: '#6b7280' }}>
              No bills in selected range
            </div>
          ) : (
            visibleBills.map((bill) => {
              const isPaid = bill.status === 'Paid';
              const isOverdue = bill.status === 'Overdue';
              return (
                <div
                  key={bill.id}
                  className="lesson-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onNavigate('billing')}
                >
                  <div className="lesson-left">
                    <span
                      className="lesson-icon-circle"
                      style={{
                        backgroundColor: isPaid ? '#DCFCE7' : isOverdue ? '#FEE2E2' : '#FDE7D4',
                        color: isPaid ? '#16A34A' : isOverdue ? '#EF4444' : '#EA580C',
                      }}
                    >
                      {isPaid ? (
                        <CheckCircle2 size={17} />
                      ) : isOverdue ? (
                        <AlertCircle size={17} />
                      ) : (
                        <FileText size={17} />
                      )}
                    </span>
                    <div>
                      <div className="lesson-title">{bill.customerName}</div>
                      <div className="lesson-subtitle">
                        {bill.id} · {bill.status}
                      </div>
                    </div>
                  </div>

                  <div className="lesson-time">
                    <span className="lesson-clock-badge">
                      <Clock size={12} strokeWidth={2.2} />
                    </span>
                    <span>{formatCurrency(bill.amount)}</span>
                  </div>
                </div>
              );
            })
          ))}

        {dashTab === 'drafts' &&
          (draftQuotes.length === 0 ? (
            <div className="lesson-item" style={{ justifyContent: 'center', color: '#6b7280' }}>
              No draft quotations
            </div>
          ) : (
            draftQuotes.map((qt) => (
              <div
                key={qt.id}
                className="lesson-item"
                style={{ cursor: 'pointer' }}
                onClick={() => onNavigate('quotations')}
              >
                <div className="lesson-left">
                  <span className="lesson-icon-circle" style={{ backgroundColor: '#EEF0FF', color: '#6366F1' }}>
                    <FileText size={17} />
                  </span>
                  <div>
                    <div className="lesson-title">{qt.customerName}</div>
                    <div className="lesson-subtitle">
                      {qt.id} · {qt.title}
                    </div>
                  </div>
                </div>
                <div className="lesson-time">
                  <span>{formatCurrency(calcQuotationTotals(qt).total)}</span>
                </div>
              </div>
            ))
          ))}

        {dashTab === 'trash' &&
          (trashCount === 0 ? (
            <div className="lesson-item" style={{ justifyContent: 'center', color: '#6b7280' }}>
              Recycle bin is empty
            </div>
          ) : (
            <>
              {trashedQuotes.map((qt) => (
                <div key={`tq-${qt.id}`} className="lesson-item">
                  <div className="lesson-left">
                    <span className="lesson-icon-circle" style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}>
                      <FileText size={16} />
                    </span>
                    <div>
                      <div className="lesson-title">{qt.customerName}</div>
                      <div className="lesson-subtitle">Quote · {qt.id}</div>
                    </div>
                  </div>
                  <div className="qb-quote-actions">
                    <button
                      type="button"
                      className="qb-icon-btn"
                      title="Restore Quotation"
                      onClick={() => onRestoreQuote?.(qt.id)}
                    >
                      <RotateCcw size={14} color="#16a34a" />
                    </button>
                    <button
                      type="button"
                      className="qb-icon-btn qb-icon-danger"
                      title="Delete Forever"
                      onClick={() => onForceDeleteQuote?.(qt.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {trashedBills.map((b) => (
                <div key={`tb-${b.id}`} className="lesson-item">
                  <div className="lesson-left">
                    <span className="lesson-icon-circle" style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}>
                      <Trash2 size={16} />
                    </span>
                    <div>
                      <div className="lesson-title">{b.customerName}</div>
                      <div className="lesson-subtitle">Bill · {b.id}</div>
                    </div>
                  </div>
                  <div className="qb-quote-actions">
                    <button
                      type="button"
                      className="qb-icon-btn"
                      title="Restore Bill"
                      onClick={() => onRestoreBill?.(b.id)}
                    >
                      <RotateCcw size={14} color="#16a34a" />
                    </button>
                    <button
                      type="button"
                      className="qb-icon-btn qb-icon-danger"
                      title="Delete Forever"
                      onClick={() => onForceDeleteBill?.(b.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </>
          ))}
      </div>
    </div>
  );
}
