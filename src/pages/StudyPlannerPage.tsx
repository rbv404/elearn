import React, { useState } from 'react';
import { Bell, Calendar, CheckCircle2, Flame, Plus, Target, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StudySession } from '../types/lms';

const DAYS: StudySession['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const StudyPlannerPage: React.FC = () => {
  const {
    studyPlanner,
    updateDailyGoal,
    toggleStudyReminders,
    addStudySession,
    toggleStudySessionComplete,
    deleteStudySession,
  } = useApp();

  const [goalDraft, setGoalDraft] = useState(studyPlanner.dailyGoalMinutes);
  const [day, setDay] = useState<StudySession['day']>('Tue');
  const [topic, setTopic] = useState('');
  const [minutes, setMinutes] = useState(45);

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    addStudySession(day, topic, minutes);
    setTopic('');
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-brand" style={{ marginBottom: '0.6rem' }}>
          <Calendar size={13} aria-hidden="true" />
          Smart Study Planner &amp; Motivation
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Weekly Study Planner &amp; Goals
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Organize focused study sessions, configure daily learning targets, and track streaks without overwhelm.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--brand-vibrant)', fontWeight: 700, fontSize: '0.86rem' }}>
            <Target size={17} aria-hidden="true" /> Daily Study Goal
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.65rem', alignItems: 'center' }}>
            <input
              type="number"
              min={10}
              max={300}
              value={goalDraft}
              onChange={(e) => setGoalDraft(Number(e.target.value))}
              aria-label="Daily study goal in minutes"
              className="field-input"
              style={{ width: 95 }}
            />
            <button type="button" className="btn btn-primary btn-sm" onClick={() => updateDailyGoal(goalDraft)}>
              Save Goal
            </button>
          </div>
        </div>

        <div className="card-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#fbbf24', fontWeight: 700, fontSize: '0.86rem' }}>
            <Flame size={17} aria-hidden="true" /> Active Streak
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.35rem' }}>
            {studyPlanner.streakDays} Days
          </div>
        </div>

        <div className="card-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-success)', fontWeight: 700, fontSize: '0.86rem' }}>
            <Bell size={17} aria-hidden="true" /> Study Reminders
          </div>
          <button
            type="button"
            className={`btn btn-sm ${studyPlanner.remindersEnabled ? 'btn-success' : 'btn-secondary'}`}
            style={{ marginTop: '0.65rem' }}
            aria-pressed={studyPlanner.remindersEnabled}
            onClick={toggleStudyReminders}
          >
            {studyPlanner.remindersEnabled ? 'Reminders Enabled ✓' : 'Enable Reminders'}
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <section className="card-box" aria-labelledby="add-session-heading">
          <h2 id="add-session-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>
            Schedule a Study Session
          </h2>
          <form onSubmit={handleAddSession} style={{ display: 'grid', gap: '0.9rem' }}>
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
              Day of Week
              <select value={day} onChange={(e) => setDay(e.target.value as StudySession['day'])} className="field-select">
                {DAYS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </label>

            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
              Study Topic / Course Module
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Complete Web Dev Module 3 JavaScript"
                className="field-input"
                required
              />
            </label>

            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
              Planned Duration (Minutes)
              <input
                type="number"
                min={15}
                max={240}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="field-input"
              />
            </label>

            <button type="submit" className="btn btn-primary">
              <Plus size={16} aria-hidden="true" /> Add to Timetable
            </button>
          </form>
        </section>

        <section className="card-box" aria-labelledby="timetable-heading">
          <h2 id="timetable-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>
            Weekly Study Timetable ({studyPlanner.sessions.length})
          </h2>

          {studyPlanner.sessions.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              No sessions scheduled yet. Add your first study block on the left!
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {studyPlanner.sessions.map((s) => (
                <div
                  key={s.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0.75rem 0.9rem',
                    borderRadius: '8px',
                    background: s.completed ? 'var(--bg-success-soft)' : 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <input
                      type="checkbox"
                      checked={s.completed}
                      aria-label={`Mark ${s.topic} study session complete`}
                      onChange={() => toggleStudySessionComplete(s.id)}
                      style={{ width: 18, height: 18, cursor: 'pointer' }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', textDecoration: s.completed ? 'line-through' : 'none' }}>
                        {s.topic}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {s.day} • {s.minutes} mins {s.completed && '• Completed'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    {s.completed && <CheckCircle2 size={17} color="#4ade80" aria-hidden="true" />}
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Delete ${s.topic}`}
                      onClick={() => deleteStudySession(s.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
