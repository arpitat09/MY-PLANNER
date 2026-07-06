import { useState } from 'react';
import { COLORS, DAYS } from '../utils/data';
import './Timetable.css';

export default function Timetable({ tasks, onToggleDone }) {
  const today = new Date().getDay();
  const todayIdx = today === 0 ? 6 : today - 1;
  const [activeDay, setActiveDay] = useState(todayIdx);

  const filtered = tasks
    .filter(t => {
      if (t.day === 'all') return true;
      return t.day.split(',').includes(String(activeDay));
    })
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="timetable">
      <div className="day-tabs">
        {DAYS.map((d, i) => (
          <button
            key={d}
            className={`day-tab ${i === activeDay ? 'active' : ''} ${i === todayIdx ? 'today' : ''}`}
            onClick={() => setActiveDay(i)}
          >
            {d}
            {i === todayIdx && <span className="today-dot" />}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📅</span>
          <p>No tasks for {DAYS[activeDay]}.</p>
          <small>Add tasks in the Add tab!</small>
        </div>
      ) : (
        <div className="timeline">
          {filtered.map((task, i) => {
            const color = COLORS[task.color] || COLORS[0];
            const isLast = i === filtered.length - 1;
            return (
              <div className="slot" key={task.id}>
                <div className="slot-time">{task.time}</div>
                <div className="slot-line">
                  <div className="slot-dot" style={{ background: task.done ? '#333' : color.solid, color: color.solid }} />
                  {!isLast && <div className="slot-bar" />}
                </div>
                <div
                  className={`slot-card ${task.done ? 'done' : ''}`}
                  style={{
                    background: task.done ? 'rgba(255,255,255,0.03)' : color.light,
                    borderColor: task.done ? 'rgba(255,255,255,0.04)' : color.solid + '30',
                    color: color.solid,
                  }}
                  onClick={() => onToggleDone(task.id)}
                >
                  <div className="slot-title" style={{ color: task.done ? '#444' : color.solid, textDecoration: task.done ? 'line-through' : 'none' }}>
                    {task.title}
                    {task.done && <span className="done-badge">✓</span>}
                  </div>
                  {task.desc && <div className="slot-desc" style={{ color: task.done ? '#333' : undefined }}>{task.desc}</div>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
