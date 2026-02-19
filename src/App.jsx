import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home'); // home, login, student, teacher
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  const handleLogin = (selectedRole, username) => {
    setUser(username);
    setRole(selectedRole);
    setCurrentPage(selectedRole === 'teacher' ? 'teacher' : 'student');
  };

  const handleLogout = () => {
    setUser(null);
    setRole(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <section className="hero-section animate-fade-in-up">
            <h1 className="hero-title">
              Excellence Through <br />
              <span className="gradient-text">Genuine Feedback</span>
            </h1>
            <p className="hero-subtitle">
              A comprehensive platform for students to share insights and
              for educators to foster academic excellence through data-driven improvements.
            </p>
            <div className="cta-group">
              <button
                className="btn-gradient"
                onClick={() => setCurrentPage('login')}
              >
                Enter Platform
              </button>
              <button className="btn-outline">Learn More</button>
            </div>

            <div className="features-grid" style={{ marginTop: '5rem' }}>
              <div className="glass-panel feature-card">
                <div className="icon-box">📊</div>
                <h3>Deep Analytics</h3>
                <p>Advanced data visualization for institutional growth.</p>
              </div>
              <div className="glass-panel feature-card">
                <div className="icon-box">🔒</div>
                <h3>Secure & Private</h3>
                <p>Encrypted feedback ensuring student anonymity and trust.</p>
              </div>
            </div>
          </section>
        );
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'teacher':
        return <TeacherDashboard user={user} />;
      case 'student':
        return <StudentDashboard user={user} />;
      default:
        return null;
    }
  };

  return (
    <div className="container">
      {/* Background Decor */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <main className="main-content">
        <header className="navbar animate-fade-in-up">
          <div className="logo" onClick={() => setCurrentPage('home')} style={{ cursor: 'pointer' }}>
            <span className="gradient-text">FEEDBACK PRO</span>
          </div>
          <nav className="nav-links">
            <a href="#" className="nav-link" onClick={() => setCurrentPage('home')}>Home</a>
            {currentPage !== 'home' && currentPage !== 'login' && (
              <button className="btn-primary" onClick={handleLogout}>Logout</button>
            )}
            {(currentPage === 'home' || currentPage === 'login') && (
              <button className="btn-primary" onClick={() => setCurrentPage('login')}>Login</button>
            )}
          </nav>
        </header>

        {renderPage()}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Feedback Pro | Student Evaluation System</p>
      </footer>
    </div>
  );
};

export default App;
