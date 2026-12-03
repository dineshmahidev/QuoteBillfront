import React from 'react';
import { ArrowRight, BookOpen, Clock, ExternalLink, Atom, Orbit } from 'lucide-react';
import { TrophyIllustration, MiniAvatar } from './Illustrations';

const SUBJECT_PILLS = [
  { id: 'Literature', label: 'Literature', emoji: '📚' },
  { id: 'Math', label: 'Math', emoji: '🧮' },
  { id: 'Biology', label: 'Biology', emoji: '🧬' },
];

export default function LeftColumn({ selectedSubject, onSelectSubject }) {
  return (
    <div className="edu-col-left">
      {/* Hero Olympiads Card */}
      <div className="olympiad-card">
        {/* Subtle decorative math doodles */}
        <svg className="olympiad-doodles" viewBox="0 0 320 170" fill="none">
          <path d="M210 18c-12 8-18 22-8 32" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 118c18-10 34 8 54-4" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeLinecap="round" />
          <text x="152" y="138" fill="rgba(255,255,255,0.32)" fontSize="13" fontStyle="italic" fontFamily="serif">
            y = ?
          </text>
          <circle cx="194" cy="28" r="2" fill="rgba(255,255,255,0.35)" />
          <circle cx="145" cy="98" r="1.5" fill="rgba(255,255,255,0.3)" />
        </svg>

        <div className="olympiad-content">
          <h2 className="olympiad-title">
            A series of
            <br />
            Olympiads
          </h2>
          <p className="olympiad-desc">
            A series of <span className="olympiad-highlight">Olympiads</span> for erudite people from all over the world
          </p>
          <button type="button" className="olympiad-arrow-btn" aria-label="Explore Olympiads">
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
        <div className="stat-card stat-lessons">
          <div className="stat-top">
            <span className="stat-icon stat-icon-orange">
              <BookOpen size={13} strokeWidth={2.2} />
            </span>
            <span className="stat-label">Lessons</span>
          </div>
          <div className="stat-value">78</div>
        </div>

        <div className="stat-card stat-hours">
          <div className="stat-top">
            <span className="stat-icon stat-icon-purple">
              <Clock size={13} strokeWidth={2.2} />
            </span>
            <span className="stat-label">Hours</span>
          </div>
          <div className="stat-value">43</div>
        </div>
      </div>

      {/* Subject Filter Pills */}
      <div className="subject-pills-row">
        {SUBJECT_PILLS.map((pill) => {
          const active = selectedSubject === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => onSelectSubject(active ? 'All' : pill.id)}
              className={`subject-pill ${active ? 'is-active' : ''}`}
            >
              <span className="subject-pill-emoji">{pill.emoji}</span>
              <span>{pill.label}</span>
            </button>
          );
        })}
      </div>

      {/* Course Card 1: Geometry in Action */}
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
            <Orbit size={16} strokeWidth={2} />
          </span>
          <button type="button" className="course-ext-btn course-ext-dark" aria-label="Open course">
            <ExternalLink size={14} strokeWidth={2} />
          </button>
        </div>

        <div className="course-eyebrow">GEOMETRY IN ACTION</div>
        <h3 className="course-title course-title-light">
          Creative approaches to
          <br />
          plane shapes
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
            <span className="avatar-count">+43</span>
          </div>

          <button type="button" className="course-go-btn" aria-label="Go to Geometry course">
            <ArrowRight size={15} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Course Card 2: The Microcosm Around Us */}
      <div className="course-card course-card-lavender">
        <div className="course-top">
          <span className="course-badge course-badge-lavender">
            <Atom size={16} strokeWidth={2} />
          </span>
          <button type="button" className="course-ext-btn course-ext-lavender" aria-label="Open course">
            <ExternalLink size={14} strokeWidth={2} />
          </button>
        </div>

        <div className="course-eyebrow course-eyebrow-dark">THE MICROCOSM AROUND US</div>
        <h3 className="course-title course-title-dark">Discoveries in cell</h3>
      </div>
    </div>
  );
}
