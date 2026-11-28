import { useEffect, useMemo, useState } from 'react';
import { useLocalStorage, getTodayKey, requestNotificationPermission } from './utils/storage';
import { DEFAULT_TASKS, DEFAULT_CHECKLIST } from './utils/data';
import Timetable from './components/Timetable';
import Checklist from './components/Checklist';
import AddTask from './components/AddTask';
import Progress from './components/Progress';
import CourseTracker from './components/CourseTracker';
import './App.css';

const INITIAL_COURSES = [
  {
    id: 'course-fullstack-2026',
    title: 'Become a Full-Stack Web Developer with just ONE course',
    platform: 'Udemy',
    category: 'Web Development',
    instructor: '',
    startDate: '',
    targetDate: '2027-01-31',
    totalLessons: 374,
    completedLessons: 24,
    status: 'in-progress',
    notes: 'HTML, CSS, JavaScript, Node.js, React, PostgreSQL, Web3 and DApps.',
    createdAt: '2026-11-28T00:00:00.000Z',
  },
  {
    id: 'course-java-dsa-2026',
    title: 'Master Java Programming with Data Structures & Algorithms (DSA) and LEETCODE Problems and Interview Preparation',
    platform: 'Udemy',
    category: 'Programming & DSA',
    instructor: '',
    startDate: '2026-11-28',
    targetDate: '2027-01-31',
    totalLessons: 148,
    completedLessons: 3,
    status: 'in-progress',
    notes: 'Java fundamentals, data structures, algorithms and interview preparation.',
    createdAt: '2026-11-28T00:00:00.000Z',
  },
];

function App() {
  const [tab, setTab] = useLocalStorage('planner_tab', 'timetable');
  const [tasks, setTasks] = useLocalStorage('planner_tasks', DEFAULT_TASKS);
  const [checklistTemplate, setChecklistTemplate] = useLocalStorage('planner_cl_template', DEFAULT_CHECKLIST);
  const [checkState, setCheckState] = useLocalStorage('planner_check_state', {});
  const [lastDate, setLastDate] = useLocalStorage('planner_last_date', '');
  const [courses, setCourses] = useLocalStorage('planner_courses_v1', INITIAL_COURSES);
  const [learningLogs, setLearningLogs] = useLocalStorage('planner_learning_logs_v1', []);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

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

  const handleToggleCheck = (id) => setCheckState(prev => ({ ...prev, [id]: !prev[id] }));

  const handleDeleteCheck = (id) => {
    setChecklistTemplate(prev => prev.filter(i => i.id !== id));
    setCheckState(prev => { const n = { ...prev }; delete n[id]; return n; });
  };

  const handleReset = () => {
    setCheckState({});
    setTasks(prev => prev.map(t => ({ ...t, done: false })));
  };

  const handleToggleTtDone = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const handleAddTask = (task) => setTasks(prev => [...prev, task]);
  const handleAddChecklist = (item) => setChecklistTemplate(prev => [...prev, item]);

  const handleAddCourse = (course) => setCourses(prev => [...prev, {
    ...course,
    id: `course-${Date.now()}`,
    completedLessons: Number(course.completedLessons) || 0,
    totalLessons: Number(course.totalLessons) || 0,
    status: Number(course.completedLessons) >= Number(course.totalLessons) ? 'completed' : 'in-progress',
    createdAt: new Date().toISOString(),
  }]);

  const handleUpdateCourse = (courseId, patch) => setCourses(prev => prev.map(course => (
    course.id === courseId ? { ...course, ...patch } : course
  )));

  const handleDeleteCourse = (courseId) => {
    setCourses(prev => prev.filter(course => course.id !== courseId));
  };

  const handleAddLearningLog = (log) => {
    const newLog = {
      ...log,
      id: `learning-${Date.now()}`,
      date: log.date || todayKey,
      createdAt: new Date().toISOString(),
    };
    setLearningLogs(prev => [...prev, newLog]);
    if (log.courseId && Number(log.lessonsCompleted) > 0) {
      setCourses(prev => prev.map(course => {
        if (course.id !== log.courseId) return course;
        const nextCompleted = Math.min(
          Number(course.totalLessons) || Number.MAX_SAFE_INTEGER,
          (Number(course.completedLessons) || 0) + Number(log.lessonsCompleted)
        );
        return {
          ...course,
          completedLessons: nextCompleted,
          status: nextCompleted >= Number(course.totalLessons) ? 'completed' : 'in-progress',
        };
      }));
    }
  };

  const tabs = [
    { id: 'timetable', icon: '🗓', label: 'Timetable' },
    { id: 'checklist', icon: '✅', label: 'Checklist' },
    { id: 'add', icon: '➕', label: 'Add' },
    { id: 'courses', icon: '🎓', label: 'Courses' },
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

  const courseLessons = useMemo(
    () => courses.reduce((sum, course) => sum + (Number(course.completedLessons) || 0), 0),
    [courses]
  );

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
        {tab === 'timetable' && <Timetable tasks={tasks} onToggleDone={handleToggleTtDone} />}
        {tab === 'checklist' && <Checklist items={checklist} onToggle={handleToggleCheck} onDelete={handleDeleteCheck} onReset={handleReset} />}
        {tab === 'add' && <AddTask onAddTask={handleAddTask} onAddChecklist={handleAddChecklist} />}
        {tab === 'courses' && (
          <CourseTracker
            courses={courses}
            learningLogs={learningLogs}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
            onAddLearningLog={handleAddLearningLog}
          />
        )}
        {tab === 'progress' && <Progress checklist={checklist} tasks={tasks} />}
      </div>

      <div className="bottom-nav">
        {tabs.map(t => (
          <button key={t.id} className={`nav-item ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            <span className="nav-icon">{t.icon}</span>
            <span className="nav-label">{t.label}</span>
            {t.id === 'checklist' && doneCount > 0 && <span className="nav-badge">{doneCount}</span>}
            {t.id === 'courses' && courseLessons > 0 && <span className="nav-badge">{courseLessons}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
