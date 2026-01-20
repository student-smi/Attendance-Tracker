import React, { useState, useEffect } from 'react';
import AdminModule from './components/AdminModule';
import StudentModule from './components/StudentModule';

function App() {
    // State to manage current view (home, admin, or student)
    const [currentView, setCurrentView] = useState('home');

    // State for admin authentication
    const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [passwordError, setPasswordError] = useState('');

    // State to store students data - loaded from localStorage
    const [students, setStudents] = useState([]);

    // State to store attendance records - loaded from localStorage
    const [attendanceRecords, setAttendanceRecords] = useState([]);

    // Load data from localStorage when component mounts
    useEffect(() => {
        const savedStudents = localStorage.getItem('students');
        const savedAttendance = localStorage.getItem('attendanceRecords');

        if (savedStudents) {
            setStudents(JSON.parse(savedStudents));
        }

        if (savedAttendance) {
            setAttendanceRecords(JSON.parse(savedAttendance));
        }
    }, []);

    // Save students to localStorage whenever students state changes
    useEffect(() => {
        localStorage.setItem('students', JSON.stringify(students));
    }, [students]);

    // Save attendance records to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
    }, [attendanceRecords]);

    // Function to add a new student
    const addStudent = (name, rollNumber) => {
        const newStudent = {
            id: Date.now(), // Simple unique ID
            name: name,
            rollNumber: rollNumber
        };
        setStudents([...students, newStudent]);
    };

    // Function to mark attendance
    const markAttendance = (date, attendanceData) => {
        // attendanceData is an object with rollNumber as key and status (present/absent) as value
        const newRecord = {
            id: Date.now(),
            date: date,
            attendance: attendanceData
        };
        setAttendanceRecords([...attendanceRecords, newRecord]);
    };

    // Function to handle admin login
    const handleAdminLogin = (e) => {
        e.preventDefault();
        const correctPassword = process.env.REACT_APP_ADMIN_PASSWORD || '321020';

        if (passwordInput === correctPassword) {
            setIsAdminAuthenticated(true);
            setPasswordError('');
            setPasswordInput('');
        } else {
            setPasswordError('Incorrect password! Please try again.');
            setPasswordInput('');
        }
    };

    // Function to handle admin navigation
    const handleAdminNavigation = () => {
        setCurrentView('admin');
        setIsAdminAuthenticated(false);
        setPasswordError('');
    };

    // Render different views based on currentView state
    return (
        <div className="app">
            {/* Navigation Bar */}
            <div className="nav">
                <h1>Student Attendance Tracker</h1>
                <div className="nav-buttons">
                    <button
                        className="btn-primary"
                        onClick={() => setCurrentView('home')}
                    >
                        Home
                    </button>
                    <button
                        className="btn-success"
                        onClick={handleAdminNavigation}
                    >
                        Admin Panel
                    </button>
                    <button
                        className="btn-primary"
                        onClick={() => setCurrentView('student')}
                    >
                        Student View
                    </button>
                </div>
            </div>

            {/* Conditional rendering based on currentView */}
            {currentView === 'home' && (
                <div className="container">
                    <h2>Welcome to Attendance Tracker</h2>
                    <p>Select a module:</p>
                    <ul>
                        <li><strong>Admin Panel:</strong> Add students and mark attendance</li>
                        <li><strong>Student View:</strong> Check your attendance records</li>
                    </ul>
                </div>
            )}

            {currentView === 'admin' && (
                <>
                    {!isAdminAuthenticated ? (
                        <div className="container">
                            <h2>Admin Login</h2>
                            <form onSubmit={handleAdminLogin}>
                                <div className="form-group">
                                    <label>Enter Admin Password:</label>
                                    <input
                                        type="password"
                                        value={passwordInput}
                                        onChange={(e) => setPasswordInput(e.target.value)}
                                        placeholder="Enter password"
                                        autoFocus
                                    />
                                </div>
                                {passwordError && (
                                    <div className="message error">
                                        {passwordError}
                                    </div>
                                )}
                                <button type="submit" className="btn-success">Login</button>
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => setCurrentView('home')}
                                    style={{ marginLeft: '10px' }}
                                >
                                    Cancel
                                </button>
                            </form>
                        </div>
                    ) : (
                        <AdminModule
                            students={students}
                            addStudent={addStudent}
                            markAttendance={markAttendance}
                            attendanceRecords={attendanceRecords}
                        />
                    )}
                </>
            )}
            {currentView === 'student' && (
                <StudentModule
                    students={students}
                    attendanceRecords={attendanceRecords}
                />
            )}
        </div>
    );
}

export default App;
