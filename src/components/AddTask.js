import { useState } from 'react';
import { COLORS, CATEGORIES, DAYS } from '../utils/data';
import { scheduleAlarm } from '../utils/storage';
import './AddTask.css';

export default function AddTask({ onAddTask, onAddChecklist }) {
  const [taskForm, setTaskForm] = useState({ time: '05:00', title: '', desc: '', day: 'all', cat: 'health', color: 2, alarm: false });
  const darkColors = [
    '#FF6B4A', '#A78BFA', '#00E5A0', '#60A5FA', '#FBBF24', '#94A3B8'
  ];
  const [clForm, setClForm] = useState({ label: '', time: '06:00' });
  const [tab, setTab] = useState('task');
  const [msg, setMsg] = useState('');

  const showMsg = (text) => { setMsg(text); setTimeout(() => setMsg(''), 2500); };

  const handleAddTask = () => {
    if (!taskForm.title.trim()) { showMsg('Please enter a task name!'); return; }
    onAddTask({ ...taskForm, id: Date.now(), done: false });
    if (taskForm.alarm) scheduleAlarm(taskForm.time, taskForm.title);
    setTaskForm({ time: '05:00', title: '', desc: '', day: 'all', cat: 'health', color: 0, alarm: false });
    showMsg('Task added to timetable!');
  };

  const handleAddChecklist = () => {
    if (!clForm.label.trim()) { showMsg('Please enter a checklist item!'); return; }
    onAddChecklist({ ...clForm, id: Date.now(), done: false });
    setClForm({ label: '', time: '06:00' });
    showMsg('Added to checklist!');
  };

  return (
    <div className="add-task">
      <div className="add-tabs">
        <button className={tab === 'task' ? 'active' : ''} onClick={() => setTab('task')}>Add to timetable</button>
        <button className={tab === 'checklist' ? 'active' : ''} onClick={() => setTab('checklist')}>Add to checklist</button>
      </div>

      {msg && <div className="msg-banner">{msg}</div>}

      {tab === 'task' && (
        <div className="form-card">
          <div className="section-label">Pick a colour</div>
          <div className="color-row">
            {darkColors.map((c, i) => (
              <div
                key={i}
                className={`color-dot ${taskForm.color === i ? 'selected' : ''}`}
                style={{ background: c, boxShadow: taskForm.color === i ? `0 0 14px ${c}88` : undefined }}
                onClick={() => setTaskForm(f => ({ ...f, color: i }))}
              />
            ))}
          </div>

          <div className="section-label">Time</div>
          <input type="time" value={taskForm.time} onChange={e => setTaskForm(f => ({ ...f, time: e.target.value }))} />

          <div className="section-label">Task name</div>
          <input type="text" placeholder="e.g. Workout, DSA practice..." value={taskForm.title} onChange={e => setTaskForm(f => ({ ...f, title: e.target.value }))} />

          <div className="section-label">Description (optional)</div>
          <textarea placeholder="Short description..." value={taskForm.desc} onChange={e => setTaskForm(f => ({ ...f, desc: e.target.value }))} />

          <div className="section-label">Which day?</div>
          <select value={taskForm.day} onChange={e => setTaskForm(f => ({ ...f, day: e.target.value }))}>
            <option value="all">Every day</option>
            {DAYS.map((d, i) => <option key={d} value={String(i)}>{d}</option>)}
          </select>

          <div className="section-label">Category</div>
          <select value={taskForm.cat} onChange={e => setTaskForm(f => ({ ...f, cat: e.target.value }))}>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>

          <div className="alarm-row">
            <label className="alarm-label">
              <input type="checkbox" checked={taskForm.alarm} onChange={e => setTaskForm(f => ({ ...f, alarm: e.target.checked }))} />
              <span>Set browser alarm for this task</span>
            </label>
          </div>

          <button className="submit-btn" onClick={handleAddTask}>Add to timetable</button>
        </div>
      )}

      {tab === 'checklist' && (
        <div className="form-card">
          <div className="section-label">Checklist item</div>
          <input type="text" placeholder="e.g. Drink 8 glasses of water" value={clForm.label} onChange={e => setClForm(f => ({ ...f, label: e.target.value }))} />

          <div className="section-label">Time</div>
          <input type="time" value={clForm.time} onChange={e => setClForm(f => ({ ...f, time: e.target.value }))} />

          <button className="submit-btn" onClick={handleAddChecklist}>Add to checklist</button>
        </div>
      )}
    </div>
  );
}
