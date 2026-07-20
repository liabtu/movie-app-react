import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import './Navbar.css';

const Navbar = ({ toggleTheme, theme, toggleLang, lang, t, searchTerm, setSearchTerm }) => {
  const { currentUser, login, signup, logout } = useAuth();
  const navigate = useNavigate();

  // მოდალის მართვა
  const [showModal, setShowModal] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignUp) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      setShowModal(false);
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.message.replace("Firebase:", ""));
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      console.error("Logout error", err);
    }
  };

  return (
    <nav className="navbar">
      {/* მარცხენა მხარე */}
      <div className="nav-left">
        <Link to="/" className="nav-logo">MovieGE</Link>

        <div className="nav-search-wrapper">
          <input 
            type="text" 
            placeholder={lang === 'ka' ? "ძებნა..." : "Search..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="nav-search-input"
          />
        </div>

        <ul className="nav-links">
          <li><Link to="/">{t.home}</Link></li>
          {/* ფავორიტების ლინკი გამოჩნდება მხოლოდ ავტორიზებულზე */}
          {currentUser && <li><Link to="/favorites">{t.favorites}</Link></li>}
        </ul>
      </div>

      {/* მარჯვენა მხარე */}
      <div className="nav-right">
        {currentUser ? (
          <div className="user-profile-zone">
            <span className="user-email-display">{currentUser.email}</span>
            <button onClick={handleLogout} className="navbar-auth-btn logout-style">{t.logout}</button>
          </div>
        ) : (
          <button onClick={() => { setShowModal(true); setIsSignUp(false); setError(''); }} className="navbar-auth-btn login-style">
            {t.login}
          </button>
        )}

        <button onClick={toggleLang} className="lang-btn">{lang.toUpperCase()}</button>
        <button onClick={toggleTheme} className="theme-btn">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>

      {/* მოდალური ოფცია */}
      {showModal && (
        <div className="modal-bg-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-body-form" onClick={(e) => e.stopPropagation()}>
            <h3>{isSignUp ? t.signup : t.login}</h3>
            {error && <p className="modal-error-alert">{error}</p>}
            
            <form onSubmit={handleSubmit}>
              <div className="modal-input-block">
                <label>{t.email}</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="modal-input-block">
                <label>{t.password}</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <button type="submit" className="modal-action-submit">
                {isSignUp ? t.signup : t.login}
              </button>
            </form>

            <p className="modal-toggle-text">
              {isSignUp ? t.haveAccount : t.noAccount}{' '}
              <span onClick={() => { setIsSignUp(!isSignUp); setError(''); }}>
                {isSignUp ? t.login : t.signup}
              </span>
            </p>
            <button className="modal-close-cross" onClick={() => setShowModal(false)}>×</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;