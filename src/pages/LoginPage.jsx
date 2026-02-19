import { useState } from 'react';

const DEMO_CREDENTIALS = {
    student: [
        { id: 'STU2024001', password: 'student123', name: 'Aravind Kumar' },
        { id: 'STU2024002', password: 'pass1234', name: 'Priya Sharma' },
        { id: 'STU2024003', password: 'abc12345', name: 'Rahul Verma' },
    ],
    teacher: [
        { id: 'PROF001', password: 'teacher123', name: 'Dr. Smith' },
        { id: 'PROF002', password: 'prof5678', name: 'Prof. Johnson' },
        { id: 'PROF003', password: 'edu2024', name: 'Dr. Meenakshi' },
    ],
};

const LoginPage = ({ onLogin }) => {
    const [role, setRole] = useState('student');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showCreds, setShowCreds] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const list = DEMO_CREDENTIALS[role];
        const match = list.find(
            (c) => c.id === username.trim() && c.password === password.trim()
        );

        if (match) {
            onLogin(role, match.name);
        } else {
            setError('❌ Invalid credentials. Please use the demo credentials below.');
        }
    };

    const fillCredential = (cred) => {
        setUsername(cred.id);
        setPassword(cred.password);
        setError('');
    };

    return (
        <div className="animate-fade-in-up" style={{ display: 'flex', justifyContent: 'center', paddingTop: '2rem' }}>
            <div style={{ width: '100%', maxWidth: '900px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>

                {/* Login Form */}
                <div className="glass-panel form-container" style={{ margin: 0 }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎓</div>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>Welcome Back</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Sign in to your account</p>
                    </div>

                    <div className="role-selector">
                        <button
                            className={`role-btn ${role === 'student' ? 'active' : ''}`}
                            onClick={() => { setRole('student'); setError(''); }}
                            type="button"
                        >
                            👩‍🎓 Student
                        </button>
                        <button
                            className={`role-btn ${role === 'teacher' ? 'active' : ''}`}
                            onClick={() => { setRole('teacher'); setError(''); }}
                            type="button"
                        >
                            👨‍🏫 Teacher
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">
                                {role === 'student' ? 'Student ID' : 'Employee ID'}
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder={role === 'student' ? 'e.g. STU2024001' : 'e.g. PROF001'}
                                value={username}
                                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-input"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                                required
                            />
                        </div>

                        {error && (
                            <div style={{
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                borderRadius: '10px',
                                padding: '0.75rem 1rem',
                                marginBottom: '1rem',
                                fontSize: '0.85rem',
                                color: '#f87171',
                            }}>
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn-gradient"
                            style={{ width: '100%', marginTop: '0.5rem', padding: '1rem' }}
                        >
                            Sign In as {role === 'student' ? 'Student' : 'Teacher'}
                        </button>
                    </form>
                </div>

                {/* Demo Credentials Panel */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3>🔑 Demo Credentials</h3>
                        <button
                            onClick={() => setShowCreds(!showCreds)}
                            style={{
                                fontSize: '0.8rem',
                                color: 'var(--accent-secondary)',
                                fontWeight: '600',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                            }}
                        >
                            {showCreds ? 'Hide' : 'Show Passwords'}
                        </button>
                    </div>

                    {/* Student Credentials */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem' }}>
                            👩‍🎓 Student Accounts
                        </p>
                        {DEMO_CREDENTIALS.student.map((cred, i) => (
                            <div
                                key={i}
                                onClick={() => { setRole('student'); fillCredential(cred); }}
                                style={{
                                    padding: '0.75rem 1rem',
                                    marginBottom: '0.5rem',
                                    background: 'rgba(139, 92, 246, 0.07)',
                                    border: '1px solid rgba(139, 92, 246, 0.2)',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(139, 92, 246, 0.15)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'rgba(139, 92, 246, 0.07)'}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                    <span style={{ fontWeight: '700' }}>{cred.id}</span>
                                    <span style={{ color: 'var(--text-secondary)' }}>{showCreds ? cred.password : '••••••••'}</span>
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{cred.name}</div>
                            </div>
                        ))}
                    </div>

                    {/* Teacher Credentials */}
                    <div>
                        <p style={{ fontSize: '0.8rem', color: '#06b6d4', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem' }}>
                            👨‍🏫 Teacher Accounts
                        </p>
                        {DEMO_CREDENTIALS.teacher.map((cred, i) => (
                            <div
                                key={i}
                                onClick={() => { setRole('teacher'); fillCredential(cred); }}
                                style={{
                                    padding: '0.75rem 1rem',
                                    marginBottom: '0.5rem',
                                    background: 'rgba(6, 182, 212, 0.07)',
                                    border: '1px solid rgba(6, 182, 212, 0.2)',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(6, 182, 212, 0.15)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'rgba(6, 182, 212, 0.07)'}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                    <span style={{ fontWeight: '700' }}>{cred.id}</span>
                                    <span style={{ color: 'var(--text-secondary)' }}>{showCreds ? cred.password : '••••••••'}</span>
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{cred.name}</div>
                            </div>
                        ))}
                    </div>

                    <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                        💡 Click any card above to auto-fill the login form
                    </p>
                </div>

            </div>
        </div>
    );
};

export default LoginPage;
