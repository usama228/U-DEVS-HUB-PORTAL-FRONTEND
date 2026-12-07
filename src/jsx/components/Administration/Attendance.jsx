import { useMemo, useState } from 'react';
import AdministrationShell from './AdministrationShell';
import './administration.css';

const initialStudents = [
    { id: 1, name: 'Ayesha Khan', status: 'present' },
    { id: 2, name: 'Ali Raza', status: 'late' },
    { id: 3, name: 'Hira Noor', status: 'absent' },
    { id: 4, name: 'Zain Ahmed', status: 'present' },
    { id: 5, name: 'Maha Tariq', status: 'present' },
];

const classOptions = [
    { value: 'FS-01', label: 'FS-01 Full Stack' },
    { value: 'GD-02', label: 'GD-02 Graphics Designer' },
    { value: 'EC-01', label: 'EC-01 Ecommerce' },
    { value: 'AI-01', label: 'AI-01 AI Content' },
];

export default function Attendance() {
    const [students, setStudents] = useState(initialStudents);
    const [className, setClassName] = useState('FS-01');
    const [date, setDate] = useState('2026-10-31');
    const [saved, setSaved] = useState(false);

    const totals = useMemo(() => students.reduce((result, student) => {
        result[student.status] += 1;
        return result;
    }, { present: 0, late: 0, absent: 0 }), [students]);
    const presentCount = 24 + totals.present - 3;
    const lateCount = 3 + totals.late - 1;
    const absentCount = 2 + totals.absent - 1;
    const attendanceRate = Math.round((presentCount / (presentCount + lateCount)) * 100);

    const setStatus = (id, status) => {
        setStudents((current) => current.map((student) => (
            student.id === id ? { ...student, status } : student
        )));
        setSaved(false);
    };

    const saveAttendance = () => {
        setSaved(true);
    };

    return (
        <AdministrationShell
            title="Attendance"
            description="Admins can open any class and date, and mark or correct attendance."
            activePage="Attendance"
            action={(
                <div className="admin-heading-actions">
                    {saved && <span className="admin-saved" role="status">Attendance saved</span>}
                    <button className="btn btn-primary" type="button" onClick={saveAttendance}>Save attendance</button>
                </div>
            )}
        >
            <section className="admin-page admin-page--attendance">

            <div className="admin-filters">
                <label>
                    <span>Class</span>
                    <select value={className} onChange={(event) => { setClassName(event.target.value); setSaved(false); }}>
                        {classOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </select>
                </label>
                <label>
                    <span>Date</span>
                    <input type="date" value={date} onChange={(event) => { setDate(event.target.value); setSaved(false); }} />
                </label>
            </div>

            <div className="admin-stat-grid" aria-label="Attendance summary">
                <article className="admin-stat"><strong>{presentCount}</strong><span>Present</span></article>
                <article className="admin-stat"><strong>{lateCount}</strong><span>Late</span></article>
                <article className="admin-stat"><strong>{absentCount}</strong><span>Absent</span></article>
                <article className="admin-stat"><strong>{attendanceRate}%</strong><span>Rate</span></article>
            </div>

            <div className="admin-table-card">
                <div className="table-responsive">
                    <table className="table admin-table admin-attendance-table">
                        <thead>
                            <tr><th>Student</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            {students.map((student) => (
                                <tr key={student.id}>
                                    <td><strong className="admin-student">{student.name}</strong></td>
                                    <td>
                                        <div className="admin-attendance-options" role="group" aria-label={`Attendance for ${student.name}`}>
                                            {['present', 'late', 'absent'].map((status) => (
                                                <button
                                                    key={status}
                                                    type="button"
                                                    aria-pressed={student.status === status}
                                                    className={`admin-attendance-option${student.status === status ? ` is-${status}` : ''}`}
                                                    onClick={() => setStatus(student.id, status)}
                                                >
                                                    {status[0].toUpperCase() + status.slice(1)}
                                                </button>
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="admin-table-note">Showing {students.length} students from this class.</p>
            </div>
            </section>
        </AdministrationShell>
    );
}
