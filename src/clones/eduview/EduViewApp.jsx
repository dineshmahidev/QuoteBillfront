import React, { useState } from 'react';
import './EduViewApp.css';
import TopNav from './components/TopNav';
import LeftColumn from './components/LeftColumn';
import CenterColumn from './components/CenterColumn';
import RightColumn from './components/RightColumn';

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [timeframe, setTimeframe] = useState('Weekly');
  const [selectedDay, setSelectedDay] = useState(22);
  const [hasUnread, setHasUnread] = useState(true);

  return (
    <>
      <div className="edu-backdrop-stripes" aria-hidden="true" />
      <main className="edu-shell">
        <TopNav
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          hasUnread={hasUnread}
          onToggleBell={() => setHasUnread((prev) => !prev)}
        />

        <div className="edu-workspace">
          <div className="edu-grid">
            <LeftColumn
              selectedSubject={selectedSubject}
              onSelectSubject={setSelectedSubject}
            />
            <CenterColumn
              timeframe={timeframe}
              setTimeframe={setTimeframe}
              selectedSubject={selectedSubject}
              onSelectSubject={setSelectedSubject}
            />
            <RightColumn
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
            />
          </div>
        </div>
      </main>
    </>
  );
}
