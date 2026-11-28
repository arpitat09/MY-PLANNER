# 🗓️ My Planner App

> A personal planner with a timetable, checklist, progress tracking, and a course-learning dashboard. Track study sessions, lesson completion, coding practice, and yearly learning history.

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Visit_App-00E5A0?style=for-the-badge)](https://my-planner-xi-three.vercel.app/)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

---

## ✨ Live Demo

🔗 **[https://my-planner-xi-three.vercel.app/](https://my-planner-xi-three.vercel.app/)**

---

## 📱 Screenshots

| Timetable | Checklist | Progress |
|-----------|-----------|----------|
| Day-wise colour-coded schedule | Daily task tracker with progress bar | Stats and weekly overview |

---

## 🚀 Features

- 🗓️ **Daily Timetable** — Colour-coded tasks for each day of the week
- ✅ **Checklist** — Daily habit tracker with animated progress bar
- ➕ **Add Tasks** — Custom tasks with colour picker, time, category, and alarms
- 📊 **Progress Tracker** — Stats, completion percentage, and weekly overview
- 🎓 **Course Tracker** — Manage courses, lesson totals, completion percentage, and target dates
- 📝 **Study Sessions** — Log study time, lessons completed, coding problems, topics, and notes
- 📅 **Yearly Learning History** — Review annual totals, month-by-month study time, and individual sessions
- 🔔 **Browser Notifications** — Alarm reminders for your tasks
- 💾 **Auto Save** — All data saved automatically with localStorage
- 🔄 **Daily Reset** — Checklist resets fresh every morning automatically
- 📱 **Mobile Ready** — Works perfectly on phone browser as a PWA
- 🌙 **Dark Mode** — Beautiful dark UI with neon green accents

---

## 🛠️ Tech Stack

- **Frontend** — React 18, CSS3
- **Current storage** — Browser localStorage (this version is device/browser-specific; cloud sync is not implemented yet)
- **Notifications** — Web Notifications API
- **Deployment** — Vercel
- **PWA** — Web App Manifest for mobile install

---

## ⚡ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version recommended)
- [VSCode](https://code.visualstudio.com/)

### Installation

**Step 1 — Clone the repository**
```bash
git clone https://github.com/YourUsername/my-planner-app.git
cd my-planner-app
```

**Step 2 — Install dependencies**
```bash
npm install --legacy-peer-deps
```

**Step 3 — Start the app**
```bash
npm start
```

The app will open at **http://localhost:3000** 🎉

---

## 📂 Project Structure

```
my-planner-app/
├── public/
│   ├── index.html
│   └── manifest.json          # PWA config
├── src/
│   ├── App.js                 # Main app — all state management
│   ├── App.css                # App layout and navigation styles
│   ├── index.js               # React entry point
│   ├── index.css              # Global styles and dark theme variables
│   ├── components/
│   │   ├── Timetable.js       # Day-wise timetable view
│   │   ├── Timetable.css
│   │   ├── Checklist.js       # Daily checklist with progress bar
│   │   ├── Checklist.css
│   │   ├── AddTask.js         # Add custom tasks and checklist items
│   │   ├── AddTask.css
│   │   ├── Progress.js        # Stats and weekly overview
│   │   ├── Progress.css
│   │   ├── CourseTracker.js   # Courses, study logs, and yearly analytics
│   │   └── CourseTracker.css
│   └── utils/
│       ├── data.js            # Default tasks and checklist data
│       └── storage.js         # localStorage hooks and alarm utility
└── package.json
```

---

## 📱 Using on Your Phone

1. Run `npm start` on your laptop
2. Find your laptop's IP address:
   - **Windows:** run `ipconfig` in terminal
   - **Mac/Linux:** run `ifconfig` in terminal
3. On your phone browser, go to `http://YOUR_IP:3000`
4. **iPhone:** tap Share → Add to Home Screen
5. **Android:** tap browser menu → Add to Home Screen

---

## 🎨 Customising Your Data

To change the default timetable tasks and checklist items, edit:

```
src/utils/data.js
```

The file has two arrays:
- `DEFAULT_TASKS` — your timetable entries
- `DEFAULT_CHECKLIST` — your daily checklist items

---

## 🚀 Deploying to Vercel

**Option 1 — Via Vercel CLI:**
```bash
npm install -g vercel
vercel
```

**Option 2 — Via GitHub:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel auto-detects React and deploys instantly!

**Build command:** `npm run build`
**Output directory:** `build`

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

1. Fork the repository
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👩‍💻 Author

Built with ❤️ by **Arpita**

[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=flat&logo=github)](https://github.com/YourUsername)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat&logo=linkedin)](https://linkedin.com/in/YourProfile)

---

> *"Wake up at 4:30 am. Work out. Study. Repeat. This app keeps it all on track."* 🌱
