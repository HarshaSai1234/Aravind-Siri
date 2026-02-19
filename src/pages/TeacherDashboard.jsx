const TeacherDashboard = ({ user }) => {
    const courses = [
        { id: 1, name: 'Advanced React', responses: 45, rating: 4.8, status: 'Active' },
        { id: 2, name: 'Web Architecture', responses: 32, rating: 4.5, status: 'Active' },
        { id: 3, name: 'UI/UX Design', responses: 12, rating: 4.9, status: 'Pending' },
    ];

    return (
        <div className="animate-fade-in-up">
            <div className="section-header">
                <div>
                    <h1 className="dashboard-title">Instructor Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Prof. {user}</p>
                </div>
                <button className="btn-gradient">+ Create Feedback Form</button>
            </div>

            <div className="stats-grid">
                <div className="glass-panel stat-card">
                    <div className="stat-value gradient-text">4.7</div>
                    <div className="stat-label">Avg. Rating</div>
                </div>
                <div className="glass-panel stat-card">
                    <div className="stat-value gradient-text">89</div>
                    <div className="stat-label">Total Responses</div>
                </div>
                <div className="glass-panel stat-card">
                    <div className="stat-value gradient-text">12</div>
                    <div className="stat-label">Pending Reviews</div>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Your Courses &amp; Feedback Status</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Course Name</th>
                                <th>Responses</th>
                                <th>Avg. Rating</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map(course => (
                                <tr key={course.id}>
                                    <td>{course.name}</td>
                                    <td>{course.responses}</td>
                                    <td>⭐ {course.rating}</td>
                                    <td>
                                        <span className={`status-tag ${course.status === 'Active' ? 'status-active' : 'status-pending'}`}>
                                            {course.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button style={{ color: '#8b5cf6', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}>
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Recent Feedback Highlights</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                    {[
                        { text: '"The course material was very well structured and easy to follow."', course: 'Advanced React', rating: 5 },
                        { text: '"Would love more practical assignments and real-world examples."', course: 'Web Architecture', rating: 4 },
                        { text: '"Excellent instructor engagement and quick doubt resolution."', course: 'UI/UX Design', rating: 5 },
                    ].map((fb, i) => (
                        <div key={i} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem', fontStyle: 'italic' }}>{fb.text}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)' }}>{fb.course}</span>
                                <span>{'⭐'.repeat(fb.rating)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
