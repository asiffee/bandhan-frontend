import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import PasswordInput from '../components/passwordinput.jsx';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import ProfileForm, { emptyProfile, toFormData } from '../components/ProfileForm.jsx';

// A person looking for a rishta registers with their full profile.
export default function Register() {
  const { t, tErr } = useLang();
  const [values, setValues] = useState(emptyProfile);
  const [photos, setPhotos] = useState([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api.registerMember(toFormData(values, photos, { username: username.trim(), password }));
      login(data.token, data.user);
      navigate('/member');
    } catch (err) {
      setError(tErr(err.message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <h1>{t('memberRegTitle')}</h1>
      <p className="muted">{t('memberRegNote')}</p>
      <p className="muted small">{t('privacyNote')}</p>
      <form className="card-form" onSubmit={handleSubmit}>
        <ProfileForm values={values} onChange={setValues} photos={photos} onPhotos={setPhotos} />
        <h3 className="form-section">{t('accountSection')}</h3>
        <div className="form-grid">
          <div>
            <label>{t('username')}</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div>
            <label>{t('passwordHint')}</label>
            <PasswordInput  minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn-primary" type="submit" disabled={busy}>{t('createAccount')}</button>
      </form>
      <p>{t('areMM')} <Link to="/matchmaker-register">{t('mmRegisterHere')}</Link></p>
    </div>
  );
}
