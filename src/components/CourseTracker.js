import { useMemo, useState } from 'react';
import './CourseTracker.css';

const CATEGORIES = ['Web Development', 'Programming & DSA', 'Mobile Development', 'Design', 'Other'];

const today = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
};

const percentage = (done, total) => total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;

const formatHours = (minutes) => {
  const hours = minutes / 60;
  return hours >= 10 ? Math.round(hours).toString() : hours.toFixed(1).replace(/\.0$/, '');
};

export default function CourseTracker({
  courses,
  learningLogs,
  selectedYear,
  onYearChange,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
  onAddLearningLog,
}) {
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [showLogForm, setShowLogForm] = useState(false);
  const [activeCourse, setActiveCourse] = useState('all');
  const [courseForm, setCourseForm] = useState({
    title: '', platform: 'Udemy', category: 'Other', totalLessons: '', completedLessons: '0',
    startDate: today(), targetDate: '', notes: '',
  });
  const [logForm, setLogForm] = useState({
    courseId: courses[0]?.id || '', date: today(), minutes: '60', lessonsCompleted: '0',
    problemsSolved: '0', topic: '', notes: '',
  });

  const yearLogs = useMemo(
    () => learningLogs.filter(log => new Date(`${log.date}T00:00:00`).getFullYear() === Number(selectedYear)),
    [learningLogs, selectedYear]
  );

  const yearMinutes = yearLogs.reduce((sum, log) => sum + (Number(log.minutes) || 0), 0);
  const yearLessons = yearLogs.reduce((sum, log) => sum + (Number(log.lessonsCompleted) || 0), 0);
  const yearProblems = yearLogs.reduce((sum, log) => sum + (Number(log.problemsSolved) || 0), 0);
  const activeStudyDays = new Set(yearLogs.map(log => log.date)).size;
  const monthlyMinutes = Array.from({ length: 12 }, (_, month) => yearLogs
    .filter(log => Number(log.date.slice(5, 7)) === month + 1)
    .reduce((sum, log) => sum + (Number(log.minutes) || 0), 0));
  const maxMonthlyMinutes = Math.max(60, ...monthlyMinutes);
  const yearOptions = Array.from({ length: 9 }, (_, index) => new Date().getFullYear() - 3 + index);
  const activeCourses = courses.filter(course => course.status !== 'completed').length;
  const completedCourses = courses.filter(course => course.status === 'completed').length;

  const visibleCourses = activeCourse === 'all'
    ? courses
    : courses.filter(course => course.id === activeCourse);

  const handleCourseSubmit = (event) => {
    event.preventDefault();
    const total = Number(courseForm.totalLessons);
    const completed = Number(courseForm.completedLessons);
    if (!courseForm.title.trim() || !Number.isFinite(total) || total <= 0 || completed < 0 || completed > total) return;
    onAddCourse(courseForm);
    setCourseForm({
      title: '', platform: 'Udemy', category: 'Other', totalLessons: '', completedLessons: '0',
      startDate: today(), targetDate: '', notes: '',
    });
    setShowCourseForm(false);
  };

  const handleLogSubmit = (event) => {
    event.preventDefault();
    const minutes = Number(logForm.minutes);
    const lessons = Number(logForm.lessonsCompleted);
    const problems = Number(logForm.problemsSolved);
    if (!logForm.date || minutes < 0 || lessons < 0 || problems < 0) return;
    onAddLearningLog({
      ...logForm,
      minutes,
      lessonsCompleted: lessons,
      problemsSolved: problems,
      topic: logForm.topic.trim(),
      notes: logForm.notes.trim(),
    });
    setLogForm(prev => ({ ...prev, date: today(), minutes: '60', lessonsCompleted: '0', problemsSolved: '0', topic: '', notes: '' }));
    setShowLogForm(false);
  };

  return (
    <div className="courses-page">
      <div className="courses-heading">
        <div>
          <div className="courses-eyebrow">YOUR LEARNING JOURNEY</div>
          <h1>Course tracker</h1>
          <p>Make every study session count. Your progress adds up over time.</p>
        </div>
        <div className="courses-heading-icon">✦</div>
      </div>

      <div className="learning-summary-grid">
        <div className="learning-stat-card learning-stat-primary">
          <span className="learning-stat-label">Study time · {selectedYear}</span>
          <strong>{formatHours(yearMinutes)} <small>hrs</small></strong>
          <span className="learning-stat-foot">Recorded learning time</span>
        </div>
        <div className="learning-stat-card">
          <span className="learning-stat-label">Lessons completed</span>
          <strong>{yearLessons}</strong>
          <span className="learning-stat-foot">In {selectedYear}</span>
        </div>
        <div className="learning-stat-card">
          <span className="learning-stat-label">Problems solved</span>
          <strong>{yearProblems}</strong>
          <span className="learning-stat-foot">Coding practice logged</span>
        </div>
        <div className="learning-stat-card">
          <span className="learning-stat-label">Active study days</span>
          <strong>{activeStudyDays}</strong>
          <span className="learning-stat-foot">Days with a recorded session</span>
        </div>
        <div className="learning-stat-card">
          <span className="learning-stat-label">Courses completed</span>
          <strong>{completedCourses}<small> / {courses.length}</small></strong>
          <span className="learning-stat-foot">{activeCourses} currently in progress</span>
        </div>
      </div>

      <div className="courses-section-heading">
        <div>
          <h2>My courses</h2>
          <p>Track lessons and see your overall progress.</p>
        </div>
        <button className="learning-primary-button" onClick={() => setShowCourseForm(value => !value)}>
          {showCourseForm ? 'Close' : '+ Add course'}
        </button>
      </div>

      {showCourseForm && (
        <form className="learning-form-card" onSubmit={handleCourseSubmit}>
          <h3>Add a course</h3>
          <label>Course name<input required value={courseForm.title} onChange={e => setCourseForm({ ...courseForm, title: e.target.value })} placeholder="e.g. React Native Masterclass" /></label>
          <div className="learning-form-row">
            <label>Platform<input value={courseForm.platform} onChange={e => setCourseForm({ ...courseForm, platform: e.target.value })} placeholder="Udemy, YouTube..." /></label>
            <label>Category<select value={courseForm.category} onChange={e => setCourseForm({ ...courseForm, category: e.target.value })}>{CATEGORIES.map(category => <option key={category}>{category}</option>)}</select></label>
          </div>
          <div className="learning-form-row">
            <label>Total lessons<input type="number" min="1" required value={courseForm.totalLessons} onChange={e => setCourseForm({ ...courseForm, totalLessons: e.target.value })} /></label>
            <label>Already completed<input type="number" min="0" max={courseForm.totalLessons || undefined} value={courseForm.completedLessons} onChange={e => setCourseForm({ ...courseForm, completedLessons: e.target.value })} /></label>
          </div>
          <div className="learning-form-row">
            <label>Start date<input type="date" value={courseForm.startDate} onChange={e => setCourseForm({ ...courseForm, startDate: e.target.value })} /></label>
            <label>Target date<input type="date" value={courseForm.targetDate} onChange={e => setCourseForm({ ...courseForm, targetDate: e.target.value })} /></label>
          </div>
          <label>Notes<textarea value={courseForm.notes} onChange={e => setCourseForm({ ...courseForm, notes: e.target.value })} placeholder="What will this course help you learn?" /></label>
          <button className="learning-primary-button learning-submit" type="submit">Save course</button>
        </form>
      )}

      <div className="learning-filter-row">
        <button className={activeCourse === 'all' ? 'learning-filter active' : 'learning-filter'} onClick={() => setActiveCourse('all')}>All courses</button>
        {courses.map(course => (
          <button key={course.id} className={activeCourse === course.id ? 'learning-filter active' : 'learning-filter'} onClick={() => setActiveCourse(course.id)}>{course.title.length > 24 ? `${course.title.slice(0, 24)}…` : course.title}</button>
        ))}
      </div>

      <div className="learning-course-list">
        {visibleCourses.map(course => {
          const done = Number(course.completedLessons) || 0;
          const total = Number(course.totalLessons) || 0;
          const progress = percentage(done, total);
          return (
            <article className="learning-course-card" key={course.id}>
              <div className="learning-course-topline">
                <span className="learning-course-category">{course.category || 'Course'}</span>
                <span className={course.status === 'completed' ? 'learning-status complete' : 'learning-status'}>{course.status === 'completed' ? 'Completed' : 'In progress'}</span>
              </div>
              <h3>{course.title}</h3>
              <div className="learning-course-meta">{course.platform || 'Independent learning'}{course.targetDate ? ` · Target ${new Date(`${course.targetDate}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}</div>
              <div className="learning-progress-line"><span style={{ width: `${progress}%` }} /></div>
              <div className="learning-progress-caption"><strong>{progress}% complete</strong><span>{done} / {total} lessons</span></div>
              {course.notes && <p className="learning-course-notes">{course.notes}</p>}
              <div className="learning-course-actions">
                <label className="learning-update-label">Completed lessons
                  <input aria-label={`Completed lessons for ${course.title}`} type="number" min="0" max={total} value={done} onChange={e => {
                    const next = Math.max(0, Math.min(total, Number(e.target.value) || 0));
                    onUpdateCourse(course.id, { completedLessons: next, status: next >= total ? 'completed' : 'in-progress' });
                  }} />
                </label>
                <button className="learning-text-button" onClick={() => {
                  if (window.confirm(`Delete "${course.title}" from your course list? Its learning logs will remain in your history.`)) onDeleteCourse(course.id);
                }}>Delete</button>
              </div>
            </article>
          );
        })}
        {visibleCourses.length === 0 && <div className="learning-empty">No courses yet. Add your first course to start tracking.</div>}
      </div>

      <div className="courses-section-heading learning-log-heading">
        <div>
          <h2>Study sessions</h2>
          <p>Record what you actually worked on each day.</p>
        </div>
        <button className="learning-primary-button" onClick={() => setShowLogForm(value => !value)}>
          {showLogForm ? 'Close' : '+ Log study'}
        </button>
      </div>

      {showLogForm && (
        <form className="learning-form-card" onSubmit={handleLogSubmit}>
          <h3>Record a study session</h3>
          <label>Course<select value={logForm.courseId} onChange={e => setLogForm({ ...logForm, courseId: e.target.value })}><option value="">General learning / revision</option>{courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}</select></label>
          <div className="learning-form-row">
            <label>Date<input type="date" required value={logForm.date} onChange={e => setLogForm({ ...logForm, date: e.target.value })} /></label>
            <label>Study minutes<input type="number" min="0" required value={logForm.minutes} onChange={e => setLogForm({ ...logForm, minutes: e.target.value })} /></label>
          </div>
          <div className="learning-form-row">
            <label>Lessons completed<input type="number" min="0" value={logForm.lessonsCompleted} onChange={e => setLogForm({ ...logForm, lessonsCompleted: e.target.value })} /></label>
            <label>Coding problems solved<input type="number" min="0" value={logForm.problemsSolved} onChange={e => setLogForm({ ...logForm, problemsSolved: e.target.value })} /></label>
          </div>
          <label>Topic studied<input value={logForm.topic} onChange={e => setLogForm({ ...logForm, topic: e.target.value })} placeholder="e.g. Java arrays, React hooks" /></label>
          <label>Notes<textarea value={logForm.notes} onChange={e => setLogForm({ ...logForm, notes: e.target.value })} placeholder="What did you understand or practise?" /></label>
          <button className="learning-primary-button learning-submit" type="submit">Save study session</button>
        </form>
      )}

      <div className="learning-history-card learning-month-card">
        <div className="learning-history-header"><div><h3>Month-by-month activity</h3><p>Study time recorded in {selectedYear}.</p></div></div>
        <div className="learning-month-list">
          {monthlyMinutes.map((minutes, month) => (
            <div className="learning-month-row" key={month}>
              <span>{new Date(Number(selectedYear), month, 1).toLocaleDateString('en-IN', { month: 'short' })}</span>
              <div className="learning-month-track"><div style={{ width: `${minutes ? Math.max(2, minutes / maxMonthlyMinutes * 100) : 0}%` }} /></div>
              <strong>{minutes ? `${formatHours(minutes)}h` : '—'}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="learning-history-card">
        <div className="learning-history-header">
          <div><h3>Yearly learning history</h3><p>Your recorded activity, year by year.</p></div>
          <select aria-label="Select year" value={selectedYear} onChange={e => onYearChange(Number(e.target.value))}>
            {yearOptions.map(year => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>
        {yearLogs.length === 0 ? (
          <div className="learning-empty">No study sessions recorded for {selectedYear} yet. Log your first session to start building your annual record.</div>
        ) : (
          <div className="learning-log-list">
            {[...yearLogs].sort((a, b) => b.date.localeCompare(a.date)).map(log => {
              const course = courses.find(item => item.id === log.courseId);
              return (
                <div className="learning-log-item" key={log.id}>
                  <div className="learning-log-date">{new Date(`${log.date}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</div>
                  <div className="learning-log-content">
                    <strong>{log.topic || course?.title || 'Study session'}</strong>
                    <span>{course?.title || 'General learning'}{log.notes ? ` · ${log.notes}` : ''}</span>
                  </div>
                  <div className="learning-log-metrics">{formatHours(Number(log.minutes) || 0)}h</div>
                </div>
              );
            })}
          </div>
        )}
        <div className="learning-history-footer">
          <span>{yearLogs.length} sessions</span>
          <span>{formatHours(yearMinutes)} study hours · {yearLessons} lessons · {yearProblems} problems · {activeStudyDays} days
        </div>
      </div>
      <p className="learning-local-note">This first version saves your tracker in this browser on this device. Cloud sync and account backup are the next development stage.</p>
    </div>
  );
}
