import React from 'react';
import { MoreHorizontal, Receipt, Zap } from 'lucide-react';
import {
  BookIllustration,
  ScienceCardIllustration,
  SchoolCardIllustration,
} from './Illustrations';

const DAYS = [
  { day: 'Mon', date: 20, status: 'missed' },
  { day: 'Tue', date: 21, status: 'missed' },
  { day: 'Wed', date: 22, status: 'done' },
  { day: 'Thu', date: 23, status: 'done' },
  { day: 'Fri', date: 24, status: 'done' },
];

const MONTHS = [
  { name: 'June', bills: 23, color: '#FA9F63' },
  { name: 'July', bills: 43, color: '#9297F6' },
  { name: 'August', bills: 12, color: '#D1D5DB' },
];

export default function RightColumn({
  selectedDay,
  setSelectedDay,
  bills = [],
  fromDate = '',
  toDate = '',
  onChangeFromDate,
  onChangeToDate,
  onClearDates,
  onNavigate,
}) {
  const pendingCount = bills.filter((b) => b.status !== 'Paid').length;

  return (
    <div className="edu-col-right">
      {/* Today's billing header + Date Picker */}
      <div className="reading-header">
        <div className="card-header-row" style={{ marginBottom: 4 }}>
          <h2 className="reading-title">
            Today&apos;s billing
            <br />
            is ready
          </h2>
          {(fromDate || toDate) && (
            <button type="button" className="date-clear-btn" onClick={onClearDates}>
              Clear
            </button>
          )}
        </div>
        <div className="reading-sub">
          <span className="reading-sub-icon">
            <Receipt size={11} strokeWidth={2.3} />
          </span>
          <span>{pendingCount} pending invoices</span>
        </div>

        <div className="date-filter-row" style={{ marginTop: 10 }}>
          <label className="date-filter-field">
            <span>From</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => onChangeFromDate?.(e.target.value)}
            />
          </label>
          <label className="date-filter-field">
            <span>To</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => onChangeToDate?.(e.target.value)}
            />
          </label>
        </div>
      </div>

      {/* 5-day calendar strip */}
      <div className="calendar-strip">
        {DAYS.map(({ day, date, status }) => {
          const isSelected = selectedDay === date;
          return (
            <button
              key={date}
              type="button"
              onClick={() => setSelectedDay(date)}
              className={`calendar-day ${isSelected ? 'is-selected' : ''}`}
            >
              <span className="calendar-day-name">{day}</span>
              <span className="calendar-day-num">{date}</span>
              <span className={`calendar-status status-${status}`}>
                <Receipt size={10} strokeWidth={2.5} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Billing performance card */}
      <div className="perf-card">
        <div className="card-header-row">
          <h3 className="card-header-title">Billing performance</h3>
          <button
            type="button"
            className="dots-btn"
            aria-label="More options"
            onClick={() => onNavigate('billing')}
          >
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div className="perf-chart">
          {MONTHS.map((m, idx) => (
            <div key={m.name} className={`perf-col ${idx < 2 ? 'has-divider' : ''}`}>
              <div className="perf-bar-wrap">
                <div className="perf-top-pill" style={{ backgroundColor: m.color }} />
                <div
                  className="perf-band"
                  style={{
                    backgroundColor:
                      idx === 0
                        ? 'rgba(250, 159, 99, 0.14)'
                        : idx === 1
                        ? 'rgba(146, 151, 246, 0.14)'
                        : 'rgba(209, 213, 219, 0.2)',
                  }}
                />
              </div>
              <div className="perf-month-name">{m.name}</div>
              <div className="perf-lessons">
                <span className="perf-dot" style={{ backgroundColor: m.color }} />
                <span>{m.bills} bills</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product & Price Catalog Card (opens ProductsView without extra top tab) */}
      <div
        className="routine-banner"
        style={{ cursor: 'pointer' }}
        onClick={() => onNavigate('products')}
      >
        <div className="routine-book">
          <BookIllustration />
        </div>
        <div className="routine-text">
          <div className="routine-title">
            Product &amp; Price Catalog
            <br />
            reusable items for Bills &amp; Quotes
          </div>
          <div className="routine-sub" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Zap size={12} />
            <span>Tap to manage prebuilt prices</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="recommended-section">
        <div className="card-header-row">
          <h3 className="card-header-title">Quick actions</h3>
          <button type="button" className="dots-btn" aria-label="More actions">
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div className="recommended-grid">
          <div
            className="rec-card rec-card-science"
            style={{ cursor: 'pointer' }}
            onClick={() => onNavigate('quotations')}
          >
            <div className="rec-card-label">
              CREATE
              <br />
              CUSTOMER
              <br />
              QUOTATION
            </div>
            <div className="rec-card-art">
              <ScienceCardIllustration />
            </div>
          </div>

          <div
            className="rec-card rec-card-school"
            style={{ cursor: 'pointer' }}
            onClick={() => onNavigate('billing')}
          >
            <div className="rec-school-cloud">
              <span>MANAGE</span>
              <strong>BILLING</strong>
            </div>
            <div className="rec-card-art">
              <SchoolCardIllustration />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
