import { Link, useNavigate } from 'react-router-dom';
import { useAuth, panelPath } from '../AuthContext.jsx';
import { useLang } from '../i18n.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t, lang, setLang } = useLang();

  function handleLogout() {
    logout();
    navigate('/');
  }

  const panelName = { admin: 'adminPanel', matchmaker: 'mmPanel', member: 'memberPanel' };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        {t('brand1')} <span>{t('brand2')}</span>
      </Link>
      <div className="nav-links">
        <Link to="/">{t('home')}</Link>
        <Link to="/search">{t('searchNav')}</Link>
        <Link to="/contact">{t('contact')}</Link>
        {/* Always shown. Logged in, it opens the panel's "Add Profile" page instead. */}
        <Link to={!user ? '/register' : user.role === 'admin' ? '/admin?tab=add' : panelPath(user.role)}>{t('register')}</Link>
        {!user && <Link to="/login">{t('login')}</Link>}
        {user && <Link to={panelPath(user.role)}>{t(panelName[user.role] || 'memberPanel')}</Link>}
        {user && (
          <button className="btn-ghost" onClick={handleLogout}>
            {t('logout')} ({user.full_name})
          </button>
        )}
        <span className="lang-switch">
          <button type="button" className={'lang-btn' + (lang === 'ur' ? ' active' : '')} onClick={() => setLang('ur')}>اردو</button>
          <button type="button" className={'lang-btn' + (lang === 'en' ? ' active' : '')} onClick={() => setLang('en')}>English</button>
        </span>
      </div>
    </nav>
  );
}
