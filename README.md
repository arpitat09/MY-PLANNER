# My Planner App

A personal daily planner with timetable, checklist, and progress tracking — built with React. Works on both browser and mobile!

## Features
- Daily timetable with colour-coded tasks
- Checklist with progress bar
- Add custom tasks and checklist items
- Browser notifications / alarms
- Data saved automatically (localStorage)
- Resets every day automatically
- Works on mobile (PWA ready)

## How to run in VSCode

### Step 1 — Install Node.js
Download and install from https://nodejs.org (choose LTS version)

### Step 2 — Open this folder in VSCode
```
File > Open Folder > select the planner-app folder
```

### Step 3 — Open terminal in VSCode
```
Terminal > New Terminal  (or press Ctrl + `)
```

### Step 4 — Install dependencies
```bash
npm install
```
Wait for it to finish (2-3 minutes first time)

### Step 5 — Start the app
```bash
npm start
```
The app will open automatically in your browser at http://localhost:3000

## How to use on your phone
1. Run `npm start` on your laptop
2. Find your laptop's IP address (run `ipconfig` on Windows or `ifconfig` on Mac)
3. On your phone, open browser and go to `http://YOUR_IP:3000`
4. On iPhone: tap Share > Add to Home Screen
5. On Android: tap menu > Add to Home Screen

## Project structure
```
src/
  App.js              - Main app with all state management
  components/
    Timetable.js      - Daily timetable view
    Checklist.js      - Daily checklist with progress
    AddTask.js        - Add new tasks and checklist items
    Progress.js       - Stats and progress tracking
  utils/
    data.js           - Default tasks and checklist data
    storage.js        - localStorage hooks and alarm utility
```

## Customising your data
To change the default tasks and checklist, edit `src/utils/data.js`

## Building for production
```bash
npm run build
```
This creates a `build/` folder you can deploy to any web host.
