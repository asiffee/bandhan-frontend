import { useState } from 'react';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import PasswordInput  from '../components/passwordinput.jsx';

// A new Matchmaker signs up; the Admin must approve before they can log in.
export default function MatchmakerRegister() {
  const { t, tErr } = useLang();
  const [form, setForm] = useState({ full_name: '', phone: '', username: '', password: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await api.registerMatchmaker({ ...form, username: form.username.trim() });
      setDone(true);
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  return (
    <div className="page narrow">
      <h1>{t('mmRegTitle')}</h1>
      {done ? (
        <p className="success">{t('mmPendingMsg')}</p>
      ) : (
        <form className="card-form" onSubmit={handleSubmit}>
          <label>{t('fullNameShort')}</label>
          <input value={form.full_name} onChange={update('full_name')} required />
          <label>{t('phone')}</label>
          <input value={form.phone} onChange={update('phone')} />
          <label>{t('username')}</label>
          <input value={form.username} onChange={update('username')} required />
          <label>{t('passwordHint')}</label>
          <PasswordInput minLength={6} value={form.password} onChange={update('password')} required />
          {error && <p className="error">{error}</p>}
          <button className="btn-primary" type="submit">{t('createAccount')}</button>
        </form>
      )}
    </div>
  );
}
