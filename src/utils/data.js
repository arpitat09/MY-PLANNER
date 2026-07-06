export const COLORS = [
  { id: 0, solid: '#FF6B4A', light: 'rgba(255,107,74,0.1)', name: 'orange' },
  { id: 1, solid: '#A78BFA', light: 'rgba(167,139,250,0.1)', name: 'purple' },
  { id: 2, solid: '#00E5A0', light: 'rgba(0,229,160,0.08)', name: 'green' },
  { id: 3, solid: '#60A5FA', light: 'rgba(96,165,250,0.1)', name: 'blue' },
  { id: 4, solid: '#FBBF24', light: 'rgba(251,191,36,0.1)', name: 'amber' },
  { id: 5, solid: '#94A3B8', light: 'rgba(148,163,184,0.08)', name: 'gray' },
];

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const CATEGORIES = [
  { id: 'health', label: 'Health / fitness', color: 2 },
  { id: 'study', label: 'Study / college', color: 3 },
  { id: 'meal', label: 'Meal', color: 2 },
  { id: 'sleep', label: 'Sleep / rest', color: 5 },
  { id: 'placement', label: 'Placement prep', color: 1 },
  { id: 'other', label: 'Other', color: 5 },
];

export const DEFAULT_TASKS = [
  { id: 1, time: '04:30', title: "Wake up + powder drink", desc: "Ajwain-saunf-jeera warm water + sunlight 10 mins", day: 'all', cat: 'health', color: 2 },
  { id: 2, time: '05:00', title: "Workout — 35 mins", desc: "Full workout plan. Empty stomach = max fat burn!", day: 'all', cat: 'health', color: 0 },
  { id: 3, time: '06:00', title: "Breakfast", desc: "Idli/poha/chilla + banana. Never skip!", day: 'all', cat: 'meal', color: 2 },
  { id: 4, time: '06:15', title: "DSA + Coding", desc: "LeetCode problems — peak brain time!", day: 'all', cat: 'study', color: 1 },
  { id: 5, time: '08:00', title: "Walk to college", desc: "Brisk walk = bonus cardio!", day: '0,1,2,3,4', cat: 'health', color: 4 },
  { id: 6, time: '08:30', title: "College", desc: "8:30 am – 3:30 pm. Pay attention!", day: '0,1,2,3,4', cat: 'study', color: 3 },
  { id: 7, time: '09:00', title: "Mid-morning snack", desc: "1 fruit + 8 almonds + water", day: 'all', cat: 'meal', color: 2 },
  { id: 8, time: '12:30', title: "Lunch", desc: "Salad first, then roti/rice + dal + curd", day: 'all', cat: 'meal', color: 2 },
  { id: 9, time: '13:00', title: "Rest / nap", desc: "1 hr weekdays, 2 hrs weekends", day: 'all', cat: 'sleep', color: 5 },
  { id: 10, time: '15:30', title: "Walk back home", desc: "Brisk walk = another bonus cardio!", day: '0,1,2,3,4', cat: 'health', color: 4 },
  { id: 11, time: '16:00', title: "Evening snack", desc: "Roasted chana + tulsi-ginger drink", day: 'all', cat: 'meal', color: 4 },
  { id: 12, time: '17:15', title: "Aptitude + core subjects", desc: "OS, DBMS, reasoning, mock tests", day: 'all', cat: 'placement', color: 1 },
  { id: 13, time: '19:00', title: "Dinner", desc: "Light dinner — done by 7:30 pm!", day: 'all', cat: 'meal', color: 0 },
  { id: 14, time: '19:30', title: "Revision + HR prep", desc: "Revise today's topics, practice HR questions", day: 'all', cat: 'study', color: 1 },
  { id: 15, time: '21:00', title: "Sleep", desc: "No phone 30 mins before. Dark room. 7 hrs!", day: 'all', cat: 'sleep', color: 5 },
];

export const DEFAULT_CHECKLIST = [
  { id: 1, label: "Drank mom's powder drink + sat in sunlight", time: '04:30' },
  { id: 2, label: "Completed 35-min workout", time: '05:00' },
  { id: 3, label: "Ate breakfast — didn't skip!", time: '06:00' },
  { id: 4, label: "Solved DSA / LeetCode problems", time: '06:15' },
  { id: 5, label: "Drank 8+ glasses of water today", time: 'All day' },
  { id: 6, label: "Had mid-morning snack + water", time: '09:00' },
  { id: 7, label: "Ate lunch — salad first!", time: '12:30' },
  { id: 8, label: "Took rest / nap", time: '13:00' },
  { id: 9, label: "Had evening snack", time: '16:00' },
  { id: 10, label: "Covered aptitude or core subject", time: '17:15' },
  { id: 11, label: "Ate light dinner by 7:30 pm", time: '19:00' },
  { id: 12, label: "Revised today's topics", time: '19:30' },
  { id: 13, label: "No phone 30 mins before sleep", time: '20:30' },
  { id: 14, label: "In bed by 9 pm", time: '21:00' },
];
