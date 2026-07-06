import { DAYS } from '../utils/data';
import './Progress.css';

export default function Progress({ checklist, tasks }) {
  const done = checklist.filter(i => i.done).length;
  const total = checklist.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const today = new Date().getDay();
  const todayIdx = today === 0 ? 6 : today - 1;

  const todayTasks = tasks.filter(t => t.day === 'all' || t.day.split(',').includes(String(todayIdx)));
  const ttDone = todayTasks.filter(t => t.done).length;
  const ttPct = todayTasks.length ? Math.round((ttDone / todayTasks.length) * 100) : 0;

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const catBreakdown = checklist.reduce((acc, item) => {
    const k = item.done ? 'done' : 'pending';
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="progress-page">
      <div className="date-header">{dateStr}</div>

      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-val green">{done}</div>
          <div className="stat-lbl">Tasks done</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-val purple">{ttDone}</div>
          <div className="stat-lbl">Timetable done</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-val orange">{pct}%</div>
          <div className="stat-lbl">Completion</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-val blue">{total - done}</div>
          <div className="stat-lbl">Remaining</div>
        </div>
      </div>

      <div className="section-label">Checklist progress</div>
      <div className="bar-card">
        <div className="bar-row">
          <span>Tasks ticked off</span>
          <span>{done}/{total}</span>
        </div>
        <div className="bar-bg"><div className="bar-fill green-fill" style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="section-label">Timetable progress</div>
      <div className="bar-card">
        <div className="bar-row">
          <span>Timetable slots done</span>
          <span>{ttDone}/{todayTasks.length}</span>
        </div>
        <div className="bar-bg"><div className="bar-fill purple-fill" style={{ width: `${ttPct}%` }} /></div>
      </div>

      <div className="section-label">Weekly overview</div>
      <div className="week-grid">
        {DAYS.map((d, i) => {
          const isToday = i === todayIdx;
          return (
            <div key={d} className={`week-day ${isToday ? 'today' : ''}`}>
              <div className="week-day-name">{d}</div>
              <div className="week-day-pct">{isToday ? `${pct}%` : '—'}</div>
            </div>
          );
        })}
      </div>

      <div className="motivational-card">
        <div className="motivational-text">
          {pct === 100 ? "Perfect day! You are amazing! 🎉" :
           pct >= 70 ? "Almost there — finish strong!" :
           pct >= 40 ? "Good progress — keep it up!" :
           "Every tick brings you closer to your goals!"}
        </div>
      </div>
    </div>
  );
}
