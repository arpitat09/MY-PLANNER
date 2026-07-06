import { useEffect } from 'react';
import { useLocalStorage, getTodayKey, requestNotificationPermission } from './utils/storage';
import { DEFAULT_TASKS, DEFAULT_CHECKLIST } from './utils/data';
import Timetable from './components/Timetable';
import Checklist from './components/Checklist';
import AddTask from './components/AddTask';
import Progress from './components/Progress';
import './App.css';

export default function App() {
  const [tab, setTab] = useLocalStorage('planner_tab', 'timetable');
  const [tasks, setTasks] = useLocalStorage('planner_tasks', DEFAULT_TASKS);
  const [checklistTemplate, setChecklistTemplate] = useLocalStorage('planner_cl_template', DEFAULT_CHECKLIST);
  const [checkState, setCheckState] = useLocalStorage('planner_check_state', {});
  const [lastDate, setLastDate] = useLocalStorage('planner_last_date', '');

  const todayKey = getTodayKey();

  useEffect(() => {
    requestNotificationPermission();
    if (lastDate !== todayKey) {
      setCheckState({});
      setLastDate(todayKey);
      setTasks(prev => prev.map(t => ({ ...t, done: false })));
    }
  }, []);

  const checklist = checklistTemplate.map(item => ({
    ...item,
    done: checkState[item.id] || false,
  }));

  const handleToggleCheck = (id) => {
    setCheckState(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDeleteCheck = (id) => {
    setChecklistTemplate(prev => prev.filter(i => i.id !== id));
    setCheckState(prev => { const n = { ...prev }; delete n[id]; return n; });
  };

  const handleReset = () => {
    setCheckState({});
    setTasks(prev => prev.map(t => ({ ...t, done: false })));
  };

  const handleToggleTtDone = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const handleAddTask = (task) => {
    setTasks(prev => [...prev, task]);
  };

  const handleAddChecklist = (item) => {
    setChecklistTemplate(prev => [...prev, item]);
  };

  const tabs = [
    { id: 'timetable', icon: '🗓', label: 'Timetable' },
    { id: 'checklist', icon: '✅', label: 'Checklist' },
    { id: 'add', icon: '➕', label: 'Add' },
    { id: 'progress', icon: '📊', label: 'Progress' },
  ];

  const doneCount = checklist.filter(i => i.done).length;
  const totalCount = checklist.length;

  const dayGreeting = () => {
    const h = new Date().getHours();
    if (h < 6) return '🌙 Rise and shine';
    if (h < 12) return '☀️ Good morning';
    if (h < 17) return '⚡ Good afternoon';
    if (h < 21) return '🌆 Good evening';
    return '🌙 Good night';
  };

  return (
    <div className="app-root">
      <div className="app-header">
        <div className="app-header-left">
          <div className="app-title">My Planner</div>
          <div className="app-date">
            {dayGreeting()} · {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
          </div>
        </div>
        <div className="header-progress">
          <div className="header-pct">{totalCount ? Math.round(doneCount / totalCount * 100) : 0}%</div>
          <div className="header-lbl">done today</div>
        </div>
      </div>

      <div className="app-content">
        {tab === 'timetable' && (
          <Timetable tasks={tasks} onToggleDone={handleToggleTtDone} />
        )}
        {tab === 'checklist' && (
          <Checklist items={checklist} onToggle={handleToggleCheck} onDelete={handleDeleteCheck} onReset={handleReset} />
        )}
        {tab === 'add' && (
          <AddTask onAddTask={handleAddTask} onAddChecklist={handleAddChecklist} />
        )}
        {tab === 'progress' && (
          <Progress checklist={checklist} tasks={tasks} />
        )}
      </div>

      <div className="bottom-nav">
        {tabs.map(t => (
          <button
            key={t.id}
            className={`nav-item ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            <span className="nav-icon">{t.icon}</span>
            <span className="nav-label">{t.label}</span>
            {t.id === 'checklist' && doneCount > 0 && (
              <span className="nav-badge">{doneCount}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
