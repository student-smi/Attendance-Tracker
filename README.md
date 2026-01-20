# Student Attendance Tracker

A simple React.js application for managing student attendance without any backend, database, or external APIs. All data is stored locally using browser's localStorage.

## Features

### Admin Module
- Password protection (password: 321020 stored in .env)
- Add new students (name and roll number)
- View complete list of students
- Mark daily attendance (present/absent)
- View attendance history for all dates

### Student Module
- Select roll number to view personal attendance
- View attendance statistics (present, absent, total, percentage)
- See detailed attendance records by date

## Technologies Used
- React.js (functional components)
- useState and useEffect hooks
- localStorage for data persistence
- Vanilla CSS (no frameworks)
- Conditional rendering for navigation (no React Router)

## How to Run

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm start
   ```

3. **Open Browser:**
   - The app will automatically open at `http://localhost:3000`

## Project Structure

```
attendance-tracker/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AdminModule.js    # Admin features
│   │   └── StudentModule.js  # Student features
│   ├── App.js                # Main app with routing
│   ├── index.js              # Entry point
│   └── index.css             # Styles
├── package.json
└── README.md
```

## How It Works

### Data Storage
- All data is stored in browser's localStorage
- Students and attendance records persist between sessions
- No server or database required

### Navigation
- Simple conditional rendering based on state
- Three views: Home, Admin Panel, Student View
- Navigation buttons at the top

### Admin Workflow
1. Click on "Admin Panel" button
2. Enter password: 321020
3. Add students with name and roll number
4. Select a date
5. Mark each student as present or absent
6. Submit attendance
7. View attendance history

### Student Workflow
1. Select roll number from dropdown
2. View attendance records
3. See statistics and percentage

## Notes

- This is a beginner-friendly implementation
- All code is well-commented for learning purposes
- No authentication system (simplified for demo)
- Data persists only in the current browser
- Clearing browser data will reset the app

## Future Enhancements (Not Implemented)
- Export attendance to CSV
- Edit/delete student records
- Multiple admin accounts
- Password protection
- Date range filtering
