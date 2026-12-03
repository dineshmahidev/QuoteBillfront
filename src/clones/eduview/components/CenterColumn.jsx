import React from 'react';
import {
  ChevronDown,
  BarChart2,
  Star,
  Search,
  Box,
  GraduationCap,
  Clock,
  Lock,
  LayoutGrid,
} from 'lucide-react';
import { MiniAvatar } from './Illustrations';

const CHART_DATA = {
  Weekly: {
    lessons: 48,
    hours: 12,
    bars: [
      { day: 'Mon', value: 39, heightPct: 78, variant: 'two-tone' },
      { day: 'Tue', value: 14, heightPct: 30, variant: 'solid' },
      { day: 'Wed', value: 48, heightPct: 96, variant: 'striped' },
      { day: 'Thu', value: 24, heightPct: 48, variant: 'two-tone-short' },
      { day: 'Fri', value: 22, heightPct: 72, variant: 'two-tone' },
    ],
  },
  Month: {
    lessons: 164,
    hours: 46,
    bars: [
      { day: 'Mon', value: 52, heightPct: 72, variant: 'two-tone' },
      { day: 'Tue', value: 38, heightPct: 56, variant: 'solid' },
      { day: 'Wed', value: 68, heightPct: 95, variant: 'striped' },
      { day: 'Thu', value: 44, heightPct: 64, variant: 'two-tone-short' },
      { day: 'Fri', value: 58, heightPct: 82, variant: 'two-tone' },
    ],
  },
};

const LESSON_ITEMS = [
  {
    id: 1,
    title: 'Introduction',
    subtitle: '1 lesson',
    duration: '4:54',
    iconBg: '#FDE7D4',
    iconColor: '#EA580C',
    Icon: Search,
    locked: false,
  },
  {
    id: 2,
    title: 'Base part',
    subtitle: '4 lesson',
    duration: '3:00',
    iconBg: '#E4E6FD',
    iconColor: '#6366F1',
    Icon: Box,
    locked: false,
  },
  {
    id: 3,
    title: 'Test',
    subtitle: '1 lesson',
    duration: null,
    iconBg: '#FEF3C7',
    iconColor: '#D97706',
    Icon: GraduationCap,
    locked: true,
  },
];

export default function CenterColumn({
  timeframe,
  setTimeframe,
  selectedSubject,
  onSelectSubject,
}) {
  const data = CHART_DATA[timeframe] || CHART_DATA.Weekly;
  const subjects = ['All', 'Literature', 'Math', 'Biology'];

  const cycleSubject = () => {
    const idx = subjects.indexOf(selectedSubject);
    const next = subjects[(idx + 1) % subjects.length];
    onSelectSubject(next);
  };

  return (
    <div className="edu-col-center">
      {/* Header */}
      <div className="progress-header">
        <h1 className="progress-title">Progress</h1>
        <button type="button" className="subject-dropdown-btn" onClick={cycleSubject}>
          <span className="subject-dropdown-icon">
            <LayoutGrid size={12} strokeWidth={2.2} />
          </span>
          <span>{selectedSubject === 'All' ? 'All subjects' : selectedSubject}</span>
          <ChevronDown size={14} strokeWidth={2.2} />
        </button>
      </div>

      {/* Orange Activity Card */}
      <div className="activity-card">
        {/* Decorative background curve */}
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
            <span className="activity-num">{data.lessons}</span>
            <span className="activity-unit">lessons</span>
          </div>
          <div className="activity-divider" />
          <div className="activity-metric">
            <span className="activity-num">{data.hours}</span>
            <span className="activity-unit">hours</span>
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

      {/* Rating of students */}
      <div className="rating-card">
        <div className="rating-left">
          <span className="rating-star-badge">
            <Star size={17} fill="#F59E0B" stroke="#F59E0B" />
          </span>
          <div>
            <div className="rating-title">Rating of students</div>
            <div className="rating-subtitle">10 best students</div>
          </div>
        </div>
        <div className="avatar-stack">
          <div className="avatar-ring">
            <MiniAvatar bg="#FDE68A" hair="#4A2C1D" shirt="#6366F1" size={26} />
          </div>
          <div className="avatar-ring">
            <MiniAvatar bg="#BBF7D0" hair="#1F2937" shirt="#EC4899" size={26} />
          </div>
          <div className="avatar-ring">
            <MiniAvatar bg="#E0E7FF" hair="#7C2D12" shirt="#10B981" size={26} />
          </div>
        </div>
      </div>

      {/* Lesson List */}
      <div className="lesson-list">
        {LESSON_ITEMS.map(({ id, title, subtitle, duration, iconBg, iconColor, Icon, locked }) => (
          <div key={id} className="lesson-item">
            <div className="lesson-left">
              <span className="lesson-icon-circle" style={{ backgroundColor: iconBg, color: iconColor }}>
                <Icon size={17} strokeWidth={2.1} />
              </span>
              <div>
                <div className="lesson-title">{title}</div>
                <div className="lesson-subtitle">{subtitle}</div>
              </div>
            </div>

            {locked ? (
              <span className="lesson-lock-badge" title="Complete previous lessons to unlock">
                <Lock size={14} strokeWidth={2.2} />
              </span>
            ) : (
              <div className="lesson-time">
                <span className="lesson-clock-badge">
                  <Clock size={12} strokeWidth={2.2} />
                </span>
                <span>{duration}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
