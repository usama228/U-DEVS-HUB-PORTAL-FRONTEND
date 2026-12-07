import { useMemo, useState } from 'react';
import { Modal } from 'react-bootstrap';
import AdministrationShell from './AdministrationShell';
import './administration.css';

const initialRequests = [
    { id: 1, name: 'Ayesha Khan', phone: '0324 9351851', course: 'Full Stack', className: 'FS-01', status: 'pending' },
    { id: 2, name: 'Ali Raza', phone: '0333 7654321', course: 'Graphics Designer', className: 'GD-02', status: 'pending' },
    { id: 3, name: 'Hira Noor', phone: '0345 1122233', course: 'Ecommerce', className: 'EC-01', status: 'pending' },
    { id: 4, name: 'Zain Ahmed', phone: '0300 9998887', course: 'AI Content', className: 'AI-01', status: 'pending' },
];

const classOptions = ['FS-01', 'GD-02', 'EC-01', 'AI-01'];
const initialCounts = { all: 86, pending: 14, approved: 68, rejected: 4 };

export default function Enrollments() {
    const [requests, setRequests] = useState(initialRequests);
    const [filter, setFilter] = useState('all');
    const [counts, setCounts] = useState(initialCounts);
    const [showForm, setShowForm] = useState(false);
    const [newStudent, setNewStudent] = useState({ name: '', phone: '', course: '', className: classOptions[0] });

    const visibleRequests = useMemo(
        () => requests.filter((request) => filter === 'all' || request.status === filter),
        [filter, requests],
    );

    const updateStatus = (id, status) => {
        const request = requests.find((item) => item.id === id);
        if (!request || request.status !== 'pending') return;

        setRequests((current) => current.map((item) => (
            item.id === id ? { ...item, status } : item
        )));
        setCounts((current) => ({
            ...current,
            pending: current.pending - 1,
            [status]: current[status] + 1,
        }));
    };

    const updateClass = (id, className) => {
        setRequests((current) => current.map((request) => (
            request.id === id ? { ...request, className } : request
        )));
    };

    const addStudent = (event) => {
        event.preventDefault();
        const request = {
            ...newStudent,
            id: Date.now(),
            status: 'pending',
        };
        setRequests((current) => [...current, request]);
        setCounts((current) => ({
            ...current,
            all: current.all + 1,
            pending: current.pending + 1,
        }));
        setNewStudent({ name: '', phone: '', course: '', className: classOptions[0] });
        setShowForm(false);
    };

    return (
        <AdministrationShell
            title="Enrollments"
            description="Approve or reject enrollment requests and assign each student to a class."
            activePage="Enrollments"
            action={(
                <button className="btn btn-primary" type="button" onClick={() => setShowForm(true)}>
                    Enroll student
                </button>
            )}
        >
            <section className="admin-page admin-page--enrollments">
                <div className="admin-tabs" role="tablist" aria-label="Filter enrollment requests">
                    {Object.entries(counts).map(([status, count]) => (
                        <button
                            key={status}
                            type="button"
                            role="tab"
                            aria-selected={filter === status}
                            className={`admin-tab${filter === status ? ' is-active' : ''}`}
                            onClick={() => setFilter(status)}
                        >
                            {status === 'all' ? 'All' : status[0].toUpperCase() + status.slice(1)} {count}
                        </button>
                    ))}
                </div>

                <div className="admin-table-card">
                    <div className="table-responsive">
                        <table className="table admin-table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Phone</th>
                                    <th>Course</th>
                                    <th>Assign class</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {visibleRequests.map((request) => (
                                    <tr key={request.id}>
                                        <td>
                                            <div className="admin-student-cell">
                                                <span className="admin-student-avatar" aria-hidden="true" />
                                                <strong className="admin-student">{request.name}</strong>
                                            </div>
                                        </td>
                                        <td>{request.phone}</td>
                                        <td>{request.course}</td>
                                        <td>
                                            <select
                                                className="admin-select"
                                                aria-label={`Assign class to ${request.name}`}
                                                value={request.className}
                                                onChange={(event) => updateClass(request.id, event.target.value)}
                                            >
                                                {classOptions.map((className) => (
                                                    <option key={className} value={className}>{className}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td><span className={`admin-status admin-status--${request.status}`}>{request.status}</span></td>
                                        <td>
                                            {request.status === 'pending' ? (
                                                <div className="admin-actions">
                                                    <button className="btn btn-primary btn-sm" type="button" onClick={() => updateStatus(request.id, 'approved')}>Approve</button>
                                                    <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => updateStatus(request.id, 'rejected')}>Reject</button>
                                                </div>
                                            ) : <span className="admin-muted">Reviewed</span>}
                                        </td>
                                    </tr>
                                ))}
                                {visibleRequests.length === 0 && (
                                    <tr><td className="admin-empty" colSpan="6">No {filter} enrollment requests.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <Modal show={showForm} onHide={() => setShowForm(false)} centered>
                <form onSubmit={addStudent}>
                    <Modal.Header closeButton>
                        <Modal.Title>Enroll student</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="admin-form">
                        <label>
                            Student name
                            <input required value={newStudent.name} onChange={(event) => setNewStudent({ ...newStudent, name: event.target.value })} />
                        </label>
                        <label>
                            Phone
                            <input required value={newStudent.phone} onChange={(event) => setNewStudent({ ...newStudent, phone: event.target.value })} />
                        </label>
                        <label>
                            Course
                            <input required value={newStudent.course} onChange={(event) => setNewStudent({ ...newStudent, course: event.target.value })} />
                        </label>
                        <label>
                            Assign class
                            <select value={newStudent.className} onChange={(event) => setNewStudent({ ...newStudent, className: event.target.value })}>
                                {classOptions.map((className) => <option key={className}>{className}</option>)}
                            </select>
                        </label>
                    </Modal.Body>
                    <Modal.Footer>
                        <button className="btn btn-outline-primary" type="button" onClick={() => setShowForm(false)}>Cancel</button>
                        <button className="btn btn-primary" type="submit">Add enrollment</button>
                    </Modal.Footer>
                </form>
            </Modal>
        </AdministrationShell>
    );
}
