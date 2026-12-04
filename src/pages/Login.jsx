import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, panelPath } from '../AuthContext.jsx';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import PasswordInput from '../components/passwordinput.jsx';

// One login page for Admin, Matchmakers and Members.
export default function Login() {
  const { t, tErr } = useLang();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const data = await api.login(username.trim(), password);
      login(data.token, data.user);
      navigate(panelPath(data.user.role));
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  return (
    <div className="page narrow">
      <h1>{t('login')}</h1>
      <form className="card-form" onSubmit={handleSubmit}>
        <label>{t('username')}</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        <label>{t('password')}</label>
        <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" type="submit">{t('login')}</button>
      </form>
      <p>{t('noAccount')} <Link to="/register">{t('registerHere')}</Link></p>
      <p>{t('areMM')} <Link to="/matchmaker-register">{t('mmRegisterHere')}</Link></p>
    </div>
  );
}
