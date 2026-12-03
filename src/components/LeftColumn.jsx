import React from 'react';
import {
  ArrowRight,
  FileText,
  CreditCard,
  ExternalLink,
  Receipt,
  Wallet,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { TrophyIllustration, MiniAvatar } from './Illustrations';
import { formatCurrency } from '../data/store';

const FILTER_PILLS = [
  { id: 'All', label: 'All', Icon: Receipt },
  { id: 'Paid', label: 'Paid', Icon: CheckCircle2 },
  { id: 'Pending', label: 'Pending', Icon: Clock },
];

export default function LeftColumn({
  quotations = [],
  bills = [],
  selectedFilter,
  onSelectFilter,
  onNavigate,
}) {
  const latestQuote = quotations[0];
  const collectedTotal = bills.reduce((s, b) => s + Number(b.paidAmount || 0), 0);

  return (
    <div className="edu-col-left">
      {/* Hero Card: Create Customer Quotation */}
      <div className="olympiad-card">
        <svg className="olympiad-doodles" viewBox="0 0 320 170" fill="none">
          <path d="M210 18c-12 8-18 22-8 32" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 118c18-10 34 8 54-4" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeLinecap="round" />
          <text x="150" y="138" fill="rgba(255,255,255,0.32)" fontSize="13" fontStyle="italic" fontFamily="serif">
            ₹ = ?
          </text>
          <circle cx="194" cy="28" r="2" fill="rgba(255,255,255,0.35)" />
          <circle cx="145" cy="98" r="1.5" fill="rgba(255,255,255,0.3)" />
        </svg>

        <div className="olympiad-content">
          <h2 className="olympiad-title">
            Create New
            <br />
            Quotation
          </h2>
          <p className="olympiad-desc">
            Build and send <span className="olympiad-highlight">quotations</span> to customers in seconds
          </p>
          <button
            type="button"
            className="olympiad-arrow-btn"
            aria-label="Create New Quotation"
            onClick={() => onNavigate('quotations')}
          >
            <span className="olympiad-arrow-inner">
              <ArrowRight size={15} strokeWidth={2.3} />
            </span>
          </button>
        </div>

        <div className="olympiad-trophy">
          <TrophyIllustration />
        </div>
      </div>

      {/* Stat Cards Row */}
      <div className="stats-row">
        <div
          className="stat-card stat-lessons"
          style={{ cursor: 'pointer' }}
          onClick={() => onNavigate('quotations')}
        >
          <div className="stat-top">
            <span className="stat-icon stat-icon-orange">
              <FileText size={13} strokeWidth={2.2} />
            </span>
            <span className="stat-label">Quotations</span>
          </div>
          <div className="stat-value">{quotations.length}</div>
        </div>

        <div
          className="stat-card stat-hours"
          style={{ cursor: 'pointer' }}
          onClick={() => onNavigate('billing')}
        >
          <div className="stat-top">
            <span className="stat-icon stat-icon-purple">
              <CreditCard size={13} strokeWidth={2.2} />
            </span>
            <span className="stat-label">Invoices</span>
          </div>
          <div className="stat-value">{bills.length}</div>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="subject-pills-row">
        {FILTER_PILLS.map(({ id, label, Icon }) => {
          const active = selectedFilter === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectFilter(id)}
              className={`subject-pill ${active ? 'is-active' : ''}`}
            >
              <Icon size={13} strokeWidth={2.2} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Recent Quotation Dark Card */}
      <div className="course-card course-card-dark">
        <svg className="course-ribbon" viewBox="0 0 280 150" fill="none">
          <path
            d="M120 135C165 110 140 50 190 38C235 28 245 78 215 95C190 109 175 78 205 62C235 46 270 68 285 92"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>

        <div className="course-top">
          <span className="course-badge course-badge-dark">
            <Receipt size={16} strokeWidth={2} />
          </span>
          <button
            type="button"
            className="course-ext-btn course-ext-dark"
            aria-label="Open quotations"
            onClick={() => onNavigate('quotations')}
          >
            <ExternalLink size={14} strokeWidth={2} />
          </button>
        </div>

        <div className="course-eyebrow">
          RECENT QUOTATION · {latestQuote ? latestQuote.id : 'NONE'}
        </div>
        <h3 className="course-title course-title-light">
          {latestQuote ? latestQuote.customerName : 'No quotations yet'}
          <br />
          {latestQuote ? latestQuote.title : 'Create your first quote'}
        </h3>

        <div className="course-footer">
          <div className="avatar-stack">
            <div className="avatar-ring">
              <MiniAvatar bg="#FDE68A" hair="#4A2C1D" shirt="#6366F1" size={24} />
            </div>
            <div className="avatar-ring">
              <MiniAvatar bg="#BBF7D0" hair="#1F2937" shirt="#EC4899" size={24} />
            </div>
            <div className="avatar-ring">
              <MiniAvatar bg="#E0E7FF" hair="#7C2D12" shirt="#10B981" size={24} />
            </div>
            <span className="avatar-count">+{quotations.length}</span>
          </div>

          <button
            type="button"
            className="course-go-btn"
            aria-label="Go to Quotations"
            onClick={() => onNavigate('quotations')}
          >
            <ArrowRight size={15} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Billing Summary Lavender Card */}
      <div
        className="course-card course-card-lavender"
        style={{ cursor: 'pointer' }}
        onClick={() => onNavigate('billing')}
      >
        <div className="course-top">
          <span className="course-badge course-badge-lavender">
            <Wallet size={16} strokeWidth={2} />
          </span>
          <button type="button" className="course-ext-btn course-ext-lavender" aria-label="Open billing">
            <ExternalLink size={14} strokeWidth={2} />
          </button>
        </div>

        <div className="course-eyebrow course-eyebrow-dark">BILLING COLLECTED</div>
        <h3 className="course-title course-title-dark">
          {formatCurrency(collectedTotal)} received
        </h3>
      </div>
    </div>
  );
}
