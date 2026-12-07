import { useState } from 'react';
import AdministrationShell from './AdministrationShell';
import './administration.css';

const initialEnrollments = [
    { id: 1, student: 'Ayesha Khan', course: 'Full Stack', className: 'FS-01', status: 'pending' },
    { id: 2, student: 'Ali Raza', course: 'Graphics Designer', className: 'GD-02', status: 'pending' },
    { id: 3, student: 'Hira Noor', course: 'Ecommerce', className: 'EC-01', status: 'approved' },
    { id: 4, student: 'Zain Ahmed', course: 'AI Content', className: 'AI-01', status: 'approved' },
];

const summary = [
    { label: 'Students', value: 128 },
    { label: 'Instructors', value: 9 },
    { label: 'Courses', value: 4 },
    { label: 'Classes', value: 12 },
    { label: 'Candidates', value: 23 },
];

const enrollmentBars = [
    { month: 'Jan', height: 42 },
    { month: 'Feb', height: 57 },
    { month: 'Mar', height: 48 },
    { month: 'Apr', height: 70 },
    { month: 'May', height: 62 },
    { month: 'Jun', height: 84 },
    { month: 'Jul', height: 96 },
];

const recentActivity = [
    'HR added candidate Sana R.',
    'Hamza moved to Interview',
    'Class FS-01 created',
    'Ayesha enrolled in Full Stack',
];

export default function AdminDashboard() {
    const [enrollments, setEnrollments] = useState(initialEnrollments);
    const [pendingCount, setPendingCount] = useState(14);

    const approveEnrollment = (id) => {
        const enrollment = enrollments.find((item) => item.id === id);
        if (!enrollment || enrollment.status !== 'pending') return;

        setEnrollments((current) => current.map((item) => (
            item.id === id ? { ...item, status: 'approved' } : item
        )));
        setPendingCount((current) => current - 1);
    };

    return (
        <AdministrationShell
            title="Admin dashboard"
            workspaceTitle="Welcome, Usama"
            description="Same full access for all three admins (Usama, UDevs HR, UDevs Admin). Pending enrollments are the first thing they see."
            activePage="Overview"
        >
            <section className="admin-dashboard">
                <div className="admin-dashboard__stats">
                    {summary.map((item) => (
                        <article className="admin-dashboard__stat" key={item.label}>
                            <strong>{item.value}</strong>
                            <span>{item.label}</span>
                        </article>
                    ))}
                    <article className="admin-dashboard__stat">
                        <strong>{pendingCount}</strong>
                        <span>Pending</span>
                    </article>
                </div>

                <div className="admin-dashboard__overview">
                    <section className="admin-dashboard__panel admin-dashboard__chart">
                        <h3>Enrollments per month</h3>
                        <div className="admin-dashboard__bars" role="img" aria-label="Monthly enrollment trend">
                            {enrollmentBars.map((bar) => (
                                <span
                                    key={bar.month}
                                    className="admin-dashboard__bar"
                                    style={{ height: `${bar.height}%` }}
                                    title={bar.month}
                                />
                            ))}
                        </div>
                    </section>

                    <section className="admin-dashboard__panel admin-dashboard__activity">
                        <h3>Recent activity</h3>
                        <ul>
                            {recentActivity.map((activity) => <li key={activity}>{activity}</li>)}
                        </ul>
                    </section>
                </div>

                <div className="admin-table-card admin-dashboard__table-card">
                    <div className="table-responsive">
                        <table className="table admin-table admin-dashboard__table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Course</th>
                                    <th>Class</th>
                                    <th>Status</th>
                                    <th aria-label="Action" />
                                </tr>
                            </thead>
                            <tbody>
                                {enrollments.map((enrollment) => (
                                    <tr key={enrollment.id}>
                                        <td>{enrollment.student}</td>
                                        <td>{enrollment.course}</td>
                                        <td>{enrollment.className}</td>
                                        <td>
                                            <span className={`admin-status admin-status--${enrollment.status}`}>
                                                {enrollment.status}
                                            </span>
                                        </td>
                                        <td>
                                            {enrollment.status === 'pending' && (
                                                <button
                                                    className="btn btn-primary btn-sm"
                                                    type="button"
                                                    onClick={() => approveEnrollment(enrollment.id)}
                                                >
                                                    Approve
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </AdministrationShell>
    );
}
