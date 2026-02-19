import { useState } from 'react';

const StudentDashboard = ({ user }) => {
    const [submitted, setSubmitted] = useState({});
    const [ratings, setRatings] = useState({});

    const pendingFeedback = [
        { id: 101, instructor: 'Dr. Smith', course: 'Advanced React', type: 'Mid-term Review', deadline: '2026-03-01' },
        { id: 102, instructor: 'Prof. Johnson', course: 'Web Architecture', type: 'Course Materials', deadline: '2026-02-25' },
    ];

    const handleSubmit = (id) => {
        setSubmitted(prev => ({ ...prev, [id]: true }));
    };

    const handleRating = (id, star) => {
        setRatings(prev => ({ ...prev, [id]: star }));
    };

    return (
        <div className="animate-fade-in-up">
            <div className="section-header">
                <div>
                    <h1 className="dashboard-title">Student Portal</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Hello, {user}. Share your thoughts to help us improve.</p>
                </div>
            </div>

            <div className="feedback-grid">
                {/* Pending Feedback Forms */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>Required Feedback</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                        You have {pendingFeedback.filter(f => !submitted[f.id]).length} pending survey(s).
                    </p>

                    {pendingFeedback.map(item => (
                        <div key={item.id} style={{ padding: '1.5rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                            {submitted[item.id] ? (
                                <div style={{ textAlign: 'center', padding: '1rem' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                                    <p style={{ color: '#10b981', fontWeight: '600' }}>Feedback Submitted!</p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Thank you for {item.course}</p>
                                </div>
                            ) : (
                                <>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: '700' }}>{item.instructor}</span>
                                        <span className="status-tag status-pending">Due: {item.deadline}</span>
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                                        {item.course} — {item.type}
                                    </p>
                                    {/* Star Rating */}
                                    <div style={{ marginBottom: '1rem' }}>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Rate this course:</p>
                                        <div style={{ display: 'flex', gap: '4px' }}>
                                            {[1, 2, 3, 4, 5].map(star => (
                                                <button
                                                    key={star}
                                                    onClick={() => handleRating(item.id, star)}
                                                    style={{
                                                        fontSize: '1.4rem',
                                                        background: 'none',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        filter: ratings[item.id] >= star ? 'none' : 'grayscale(1)',
                                                        transition: 'transform 0.2s',
                                                    }}
                                                >
                                                    ⭐
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <textarea
                                        className="form-input"
                                        placeholder="Share your detailed feedback here..."
                                        rows={3}
                                        style={{ resize: 'none', marginBottom: '1rem' }}
                                    />
                                    <button
                                        className="btn-gradient"
                                        style={{ width: '100%', padding: '0.7rem' }}
                                        onClick={() => handleSubmit(item.id)}
                                    >
                                        Submit Feedback
                                    </button>
                                </>
                            )}
                        </div>
                    ))}
                </div>

                {/* Aggregated Insights */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>Aggregated Insights</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                        Results from collective student surveys.
                    </p>

                    {[
                        { label: 'Institutional Support', value: 85, color: '#8b5cf6' },
                        { label: 'Course Content Quality', value: 92, color: '#06b6d4' },
                        { label: 'Instructor Effectiveness', value: 88, color: '#10b981' },
                        { label: 'Learning Resources', value: 76, color: '#f59e0b' },
                    ].map((item, i) => (
                        <div key={i} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.9rem' }}>{item.label}</span>
                                <span style={{ fontWeight: '700', color: item.color }}>{item.value}%</span>
                            </div>
                            <div style={{ background: 'var(--border-color)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{
                                    background: item.color,
                                    width: `${item.value}%`,
                                    height: '100%',
                                    borderRadius: '4px',
                                    transition: 'width 1s ease',
                                }}></div>
                            </div>
                        </div>
                    ))}

                    {/* Summary Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
                        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#10b981' }}>243</div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Total Responses</div>
                        </div>
                        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#8b5cf6' }}>4.6</div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Avg. Score</div>
                        </div>
                    </div>

                    <button className="btn-outline" style={{ width: '100%', marginTop: '1.5rem' }}>
                        View Full Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
