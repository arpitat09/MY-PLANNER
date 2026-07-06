import './Checklist.css';

export default function Checklist({ items, onToggle, onDelete, onReset }) {
  const done = items.filter(i => i.done).length;
  const total = items.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const getMessage = () => {
    if (pct === 100) return "Perfect day! You crushed it! 🎉";
    if (pct >= 70) return "Almost there — keep going!";
    if (pct >= 40) return "Good progress — more than halfway!";
    if (pct > 0) return "Great start — keep ticking!";
    return "Start ticking — you can do this!";
  };

  return (
    <div className="checklist">
      <div className="progress-card">
        <div className="progress-header">
          <span className="progress-label">Today's progress</span>
          <span className="progress-count">{done} / {total}</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-msg">{getMessage()}</div>
      </div>

      <div className="cl-items">
        {items.map(item => (
          <div
            key={item.id}
            className={`cl-item ${item.done ? 'done' : ''}`}
            onClick={() => onToggle(item.id)}
          >
            <div className={`chk-box ${item.done ? 'checked' : ''}`}>
              {item.done && <span className="chk-tick">✓</span>}
            </div>
            <div className="cl-body">
              <div className={`cl-label ${item.done ? 'done-text' : ''}`}>{item.label}</div>
              <div className="cl-time">{item.time}</div>
            </div>
            <button
              className="del-btn"
              onClick={e => { e.stopPropagation(); onDelete(item.id); }}
              aria-label="Delete"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="empty-state" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
          <p>No checklist items yet.</p>
          <small>Add items in the Add tab!</small>
        </div>
      )}

      <button className="reset-btn" onClick={onReset}>
        Reset for tomorrow
      </button>
    </div>
  );
}
