import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, panelPath } from '../AuthContext.jsx';
import { api, getTrusted, setTrusted } from '../api.js';
import { useLang } from '../i18n.jsx';
import PasswordInput from '../components/passwordinput.jsx';

// One login page for Admin, Matchmakers and Members.
// If the Admin has two-step login on and this is not a remembered computer,
// a second step asks for the 6-digit code from the phone app.
export default function Login() {
  const { t, tErr } = useLang();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [ticket, setTicket] = useState(null);
  const [code, setCode] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function finish(data) {
    if (data.trusted) setTrusted(data.trusted);
    login(data.token, data.user);
    navigate(panelPath(data.user.role));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api.login(username.trim(), password, getTrusted());
      if (data.need_code) {
        setTicket(data.ticket);
        setCode('');
      } else {
        finish(data);
      }
    } catch (err) {
      setError(tErr(err.message));
    } finally {
      setBusy(false);
    }
  }

  async function handleCode(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api.loginVerify(ticket, code.trim(), remember);
      if (data.backup_left != null) alert(`${t('tfBackupUsed')} ${data.backup_left}`);
      finish(data);
    } catch (err) {
      if (err.code === 'ticket') { setTicket(null); setPassword(''); }
      setError(tErr(err.message));
    } finally {
      setBusy(false);
    }
  }

  if (ticket) {
    return (
      <div className="page narrow">
        <h1>{t('tfLoginTitle')}</h1>
        <form className="card-form" onSubmit={handleCode}>
          <p>{t('tfLoginNote')}</p>
          <label>{t('tfCode')}</label>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            required
            dir="ltr"
            style={{ fontSize: '1.4rem', letterSpacing: '0.3em', textAlign: 'center' }}
          />
          <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ width: 'auto' }} />
            {t('tfRemember')}
          </label>
          <p className="muted" style={{ fontSize: '0.9rem' }}>{t('tfRememberNote')}</p>
          {error && <p className="error">{error}</p>}
          <button className="btn-primary" type="submit" disabled={busy}>{t('tfVerify')}</button>
          <p className="muted" style={{ fontSize: '0.9rem' }}>{t('tfLostPhone')}</p>
          <button type="button" className="btn-ghost" onClick={() => { setTicket(null); setError(''); }}>{t('tfBack')}</button>
        </form>
      </div>
    );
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
        <button className="btn-primary" type="submit" disabled={busy}>{t('login')}</button>
      </form>
      <p>{t('noAccount')} <Link to="/register">{t('registerHere')}</Link></p>
      <p>{t('areMM')} <Link to="/matchmaker-register">{t('mmRegisterHere')}</Link></p>
    </div>
  );
}
