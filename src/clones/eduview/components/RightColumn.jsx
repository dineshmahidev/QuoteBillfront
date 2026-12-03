import React from 'react';
import { MoreHorizontal, BookOpen } from 'lucide-react';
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
  { name: 'June', lessons: 23, color: '#FA9F63', barWidth: '100%' },
  { name: 'July', lessons: 43, color: '#9297F6', barWidth: '100%' },
  { name: 'August', lessons: 12, color: '#D1D5DB', barWidth: '100%' },
];

export default function RightColumn({ selectedDay, setSelectedDay }) {
  return (
    <div className="edu-col-right">
      {/* Today's reading header */}
      <div className="reading-header">
        <h2 className="reading-title">
          Today&apos;s reading <span className="reading-emoji">📚</span>
          <br />
          is ready
        </h2>
        <div className="reading-sub">
          <span className="reading-sub-icon">
            <BookOpen size={11} strokeWidth={2.3} />
          </span>
          <span>Charge your mind</span>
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
                <BookOpen size={10} strokeWidth={2.5} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Progress performance card */}
      <div className="perf-card">
        <div className="card-header-row">
          <h3 className="card-header-title">Progress performance</h3>
          <button type="button" className="dots-btn" aria-label="More options">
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
                <span>{m.lessons} lessons</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reading routine banner */}
      <div className="routine-banner">
        <div className="routine-book">
          <BookIllustration />
        </div>
        <div className="routine-text">
          <div className="routine-title">
            Reading routine
            <br />
            increase your memory
          </div>
          <div className="routine-sub">📖 Reading 3 days</div>
        </div>
      </div>

      {/* Recommended for you */}
      <div className="recommended-section">
        <div className="card-header-row">
          <h3 className="card-header-title">Recommended for you</h3>
          <button type="button" className="dots-btn" aria-label="More recommendations">
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div className="recommended-grid">
          <div className="rec-card rec-card-science">
            <div className="rec-card-label">
              DISCOVERING
              <br />
              THE WONDERS
              <br />
              OF SCIENCE
            </div>
            <div className="rec-card-art">
              <ScienceCardIllustration />
            </div>
          </div>

          <div className="rec-card rec-card-school">
            <div className="rec-school-cloud">
              <span>WELCOME BACK</span>
              <strong>TO SCHOOL</strong>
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
