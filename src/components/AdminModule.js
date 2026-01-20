import React, { useState } from 'react';

function AdminModule({ students, addStudent, markAttendance, attendanceRecords }) {
    // State for adding new student
    const [studentName, setStudentName] = useState('');
    const [rollNumber, setRollNumber] = useState('');
    const [message, setMessage] = useState('');

    // State for attendance marking
    const [attendanceDate, setAttendanceDate] = useState('');
    const [attendanceStatus, setAttendanceStatus] = useState({});

    // Handle adding a new student
    const handleAddStudent = (e) => {
        e.preventDefault();

        // Validation
        if (!studentName.trim() || !rollNumber.trim()) {
            setMessage('Please fill all fields');
            return;
        }

        // Check if roll number already exists
        const exists = students.find(s => s.rollNumber === rollNumber);
        if (exists) {
            setMessage('Roll number already exists');
            return;
        }

        // Add student
        addStudent(studentName, rollNumber);
        setStudentName('');
        setRollNumber('');
        setMessage('Student added successfully!');

        // Clear message after 3 seconds
        setTimeout(() => setMessage(''), 3000);
    };

    // Handle attendance status change
    const handleAttendanceChange = (rollNumber, status) => {
        setAttendanceStatus({
            ...attendanceStatus,
            [rollNumber]: status
        });
    };

    // Submit attendance for the selected date
    const handleSubmitAttendance = (e) => {
        e.preventDefault();

        if (!attendanceDate) {
            setMessage('Please select a date');
            return;
        }

        // Check if attendance already marked for this date
        const alreadyMarked = attendanceRecords.find(
            record => record.date === attendanceDate
        );

        if (alreadyMarked) {
            setMessage('Attendance already marked for this date');
            return;
        }

        // Mark attendance for all students
        const fullAttendance = {};
        students.forEach(student => {
            fullAttendance[student.rollNumber] = attendanceStatus[student.rollNumber] || 'absent';
        });

        markAttendance(attendanceDate, fullAttendance);
        setAttendanceStatus({});
        setAttendanceDate('');
        setMessage('Attendance marked successfully!');

        // Clear message after 3 seconds
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="container">
            <h2>Admin Panel</h2>

            {/* Display messages */}
            {message && (
                <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            {/* Section 1: Add Student */}
            <div className="admin-section">
                <h3>Add New Student</h3>
                <form onSubmit={handleAddStudent}>
                    <div className="form-group">
                        <label>Student Name:</label>
                        <input
                            type="text"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                            placeholder="Enter student name"
                        />
                    </div>
                    <div className="form-group">
                        <label>Roll Number:</label>
                        <input
                            type="text"
                            value={rollNumber}
                            onChange={(e) => setRollNumber(e.target.value)}
                            placeholder="Enter roll number"
                        />
                    </div>
                    <button type="submit" className="btn-success">Add Student</button>
                </form>
            </div>

            {/* Section 2: View Students List */}
            <div className="admin-section">
                <h3>Students List ({students.length})</h3>
                {students.length === 0 ? (
                    <p>No students added yet.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Sr. No.</th>
                                <th>Name</th>
                                <th>Roll Number</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student, index) => (
                                <tr key={student.id}>
                                    <td>{index + 1}</td>
                                    <td>{student.name}</td>
                                    <td>{student.rollNumber}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Section 3: Mark Attendance */}
            <div className="admin-section">
                <h3>Mark Attendance</h3>
                {students.length === 0 ? (
                    <p>Please add students first.</p>
                ) : (
                    <form onSubmit={handleSubmitAttendance}>
                        <div className="form-group">
                            <label>Select Date:</label>
                            <input
                                type="date"
                                value={attendanceDate}
                                onChange={(e) => setAttendanceDate(e.target.value)}
                            />
                        </div>

                        <h4>Mark Students:</h4>
                        {students.map(student => (
                            <div key={student.id} className="attendance-row">
                                <span>{student.name} ({student.rollNumber})</span>
                                <button
                                    type="button"
                                    className={attendanceStatus[student.rollNumber] === 'present' ? 'btn-success' : 'btn-secondary'}
                                    onClick={() => handleAttendanceChange(student.rollNumber, 'present')}
                                >
                                    Present
                                </button>
                                <button
                                    type="button"
                                    className={attendanceStatus[student.rollNumber] === 'absent' ? 'btn-danger' : 'btn-secondary'}
                                    onClick={() => handleAttendanceChange(student.rollNumber, 'absent')}
                                >
                                    Absent
                                </button>
                            </div>
                        ))}

                        <button type="submit" className="btn-primary" style={{ marginTop: '15px' }}>
                            Submit Attendance
                        </button>
                    </form>
                )}
            </div>

            {/* Section 4: View Attendance History */}
            <div className="admin-section">
                <h3>Attendance History</h3>
                {attendanceRecords.length === 0 ? (
                    <p>No attendance records yet.</p>
                ) : (
                    <div>
                        {attendanceRecords.map(record => (
                            <div key={record.id} style={{ marginBottom: '20px' }}>
                                <h4>Date: {record.date}</h4>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Roll Number</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Object.entries(record.attendance).map(([rollNumber, status]) => {
                                            const student = students.find(s => s.rollNumber === rollNumber);
                                            return (
                                                <tr key={rollNumber}>
                                                    <td>{student ? student.name : 'Unknown'} ({rollNumber})</td>
                                                    <td style={{
                                                        color: status === 'present' ? '#27ae60' : '#e74c3c',
                                                        fontWeight: 'bold'
                                                    }}>
                                                        {status.toUpperCase()}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminModule;
