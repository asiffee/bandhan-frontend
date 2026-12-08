import { useEffect, useState } from 'react';
import { api, getTrusted, setTrusted } from '../api.js';
import { useLang } from '../i18n.jsx';
import { Tabs, StatusBadge, ProfileCard } from '../components/ui.jsx';
import { AddProfile, Suggest, ProposalList } from './MatchmakerDashboard.jsx';
import PasswordInput from '../components/passwordinput.jsx';

export default function AdminDashboard() {
  const { t } = useLang();
  const [tab, setTab] = useState('profiles');
  const [stats, setStats] = useState(null);

  function loadStats() {
    api.getStats().then(setStats).catch(() => {});
  }
  useEffect(loadStats, [tab]);

  return (
    <div className="page">
      <h1>{t('adminPanel')}</h1>
      <p className="muted">{t('adminNote')}</p>
      {stats && (
        <div className="stat-grid">
          {Object.entries(stats).map(([k, v]) => (
            <div key={k} className={`stat ${k.startsWith('pending') && v > 0 ? 'alert' : ''}`}>
              <b>{v}</b><span>{t(`stat.${k}`)}</span>
            </div>
          ))}
        </div>
      )}
      <Tabs
        tabs={[
          ['profiles', t('profilesTab')], ['accounts', t('accountsTab')], ['mmsearch', t('mmSearchTab')], ['add', t('addProfile')],
          ['suggest', t('suggest')], ['proposals', t('proposalsTab')], ['posts', t('postsTab')],
          ['contact', t('contactTab')], ['subscribers', t('subscribersTab')], ['password', t('passwordTab')], ['security', t('tfTab')],
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === 'profiles' && <Profiles onChange={loadStats} />}
      {tab === 'accounts' && <Accounts onChange={loadStats} />}
      {tab === 'mmsearch' && <MatchmakerSearch />}
      {tab === 'add' && <AddProfile onDone={() => setTab('profiles')} />}
      {tab === 'suggest' && <Suggest />}
      {tab === 'proposals' && <ProposalList canDelete />}
      {tab === 'posts' && <Posts />}
      {tab === 'contact' && <ContactSettings />}
      {tab === 'subscribers' && <Subscribers />}
      {tab === 'password' && <ChangePassword />}
      {tab === 'security' && <TwoStep />}
    </div>
  );
}

function StatusFilter({ value, onChange }) {
  const { t } = useLang();
  return (
    <Tabs
      tabs={[['pending', t('st.pending')], ['approved', t('st.approved')], ['rejected', t('st.rejected')], ['', t('all')]]}
      active={value}
      onChange={onChange}
    />
  );
}

function Profiles({ onChange }) {
  const { t, tErr } = useLang();
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  function load() {
    api.getProfiles().then(setRows).catch((e) => setError(tErr(e.message)));
    onChange();
  }
  useEffect(load, []);

  async function act(fn) {
    setError('');
    try { await fn(); load(); } catch (err) { setError(tErr(err.message)); }
  }

  if (editing) {
    return <AddProfile initial={editing} profileId={editing.id} onDone={() => { setEditing(null); load(); }} />;
  }

  const shown = rows.filter((p) => !filter || p.status === filter);
  return (
    <>
      <StatusFilter value={filter} onChange={setFilter} />
      {error && <p className="error">{error}</p>}
      {shown.length === 0 && <p className="muted">{t('noResults')}</p>}
      <div className="profile-grid">
        {shown.map((p) => (
          <ProfileCard key={p.id} p={p} showStatus>
            <p className="muted small">{p.member_id ? t('ownByMember') : t('matchmaker')}</p>
            <div className="row-actions">
              {p.status !== 'approved' && (
                <button className="btn-primary small" onClick={() => act(() => api.setProfileStatus(p.id, 'approved'))}>{t('approve')}</button>
              )}
              {p.status !== 'rejected' && (
                <button className="btn-ghost small" onClick={() => act(() => api.setProfileStatus(p.id, 'rejected'))}>{t('reject')}</button>
              )}
              {!p.member_id && <button className="btn-ghost small" onClick={() => setEditing(p)}>{t('edit')}</button>}
              <button className="btn-ghost small danger" onClick={() => confirm(t('confirmDel')) && act(() => api.deleteProfile(p.id))}>{t('del')}</button>
            </div>
          </ProfileCard>
        ))}
      </div>
    </>
  );
}

function Accounts({ onChange }) {
  const { t, tErr } = useLang();
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [error, setError] = useState('');

  function load() {
    api.getUsers().then(setRows).catch((e) => setError(tErr(e.message)));
    onChange();
  }
  useEffect(load, []);

  async function act(fn) {
    setError('');
    try { await fn(); load(); } catch (err) { setError(tErr(err.message)); }
  }

  const shown = rows.filter((u) => !filter || u.status === filter);
  return (
    <>
      <StatusFilter value={filter} onChange={setFilter} />
      {error && <p className="error">{error}</p>}
      {shown.length === 0 && <p className="muted">{t('noResults')}</p>}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>{t('photo')}</th><th>{t('fullNameShort')}</th><th>{t('username')}</th><th>{t('phone')}</th><th>{t('mmGender')}</th><th>{t('cityVillage')}</th><th>{t('district')}</th><th>{t('role')}</th><th>{t('status')}</th><th></th></tr>
          </thead>
          <tbody>
            {shown.map((u) => (
              <tr key={u.id}>
                <td>{u.photo_url ? <a href={u.photo_url} target="_blank" rel="noreferrer"><img className="account-thumb" src={u.photo_url} alt="" /></a> : '—'}</td>
                <td>{u.full_name}</td>
                <td>{u.username}</td>
                <td dir="ltr">{u.phone || '—'}</td>
                <td>{u.gender === 'male' ? t('maleOpt') : u.gender === 'female' ? t('femaleOpt') : '—'}</td>
                <td>{u.city || '—'}</td>
                <td>{u.district || '—'}</td>
                <td>{t(u.role)}</td>
                <td><StatusBadge status={u.status} /></td>
                <td className="row-actions">
                  {u.status !== 'approved' && <button className="btn-primary small" onClick={() => act(() => api.setUserStatus(u.id, 'approved'))}>{t('approve')}</button>}
                  {u.status !== 'rejected' && <button className="btn-ghost small" onClick={() => act(() => api.setUserStatus(u.id, 'rejected'))}>{t('reject')}</button>}
                  <button className="btn-ghost small danger" onClick={() => confirm(t('confirmDel')) && act(() => api.deleteUser(u.id))}>{t('del')}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// Admin only: find a matchmaker by name, or by district / village, and see
// how many rishtas they have entered (total, girls and boys).
function MatchmakerSearch() {
  const { t, tErr } = useLang();
  const [rows, setRows] = useState([]);
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { api.getMatchmakerStats().then(setRows).catch((e) => setError(tErr(e.message))); }, []);

  const has = (v, q) => String(v || '').toLowerCase().includes(q.trim().toLowerCase());
  const shown = rows.filter((m) =>
    (!name.trim() || has(m.full_name, name) || has(m.username, name)) &&
    (!place.trim() || has(m.district, place) || has(m.city, place)));
  const sum = (k) => shown.reduce((a, m) => a + m[k], 0);
  return (
    <>
      <div className="form-grid">
        <div>
          <label>{t('mmSearchName')}</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('mmSearchNamePh')} />
        </div>
        <div>
          <label>{t('mmSearchPlace')}</label>
          <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder={t('mmSearchPlacePh')} />
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <p className="muted small">{t('mmSearchCount')}: {shown.length} · {t('mmTotal')}: {sum('total')} · {t('mmGirls')}: {sum('girls')} · {t('mmBoys')}: {sum('boys')}</p>
      {shown.length === 0 && <p className="muted">{t('noResults')}</p>}
      {shown.length > 0 && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>{t('photo')}</th><th>{t('fullNameShort')}</th><th>{t('phone')}</th><th>{t('district')}</th><th>{t('cityVillage')}</th><th>{t('mmTotal')}</th><th>{t('mmGirls')}</th><th>{t('mmBoys')}</th><th>{t('status')}</th></tr>
            </thead>
            <tbody>
              {shown.map((m) => (
                <tr key={m.id}>
                  <td>{m.photo_url ? <a href={m.photo_url} target="_blank" rel="noreferrer"><img className="account-thumb" src={m.photo_url} alt="" /></a> : '—'}</td>
                  <td>{m.full_name}</td>
                  <td dir="ltr">{m.phone || '—'}</td>
                  <td>{m.district || '—'}</td>
                  <td>{m.city || '—'}</td>
                  <td><b>{m.total}</b></td>
                  <td>{m.girls}</td>
                  <td>{m.boys}</td>
                  <td><StatusBadge status={m.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function Posts() {
  const { t, tErr } = useLang();
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  function load() {
    api.getPosts().then(setPosts).catch((e) => setError(tErr(e.message)));
  }
  useEffect(load, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    const fd = new FormData();
    fd.append('title', title);
    fd.append('content', content);
    if (image) fd.append('image', image);
    try {
      await api.createPost(fd);
      setTitle('');
      setContent('');
      setImage(null);
      e.target.reset();
      setMessage(t('postPublished'));
      load();
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  async function remove(id) {
    if (!confirm(t('confirmDel'))) return;
    try { await api.deletePost(id); load(); } catch (err) { setError(tErr(err.message)); }
  }

  return (
    <>
      <h2 className="section-title">{t('publishTitle')}</h2>
      <form className="card-form" onSubmit={handleSubmit}>
        <label>{t('title')}</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        <label>{t('content')}</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} />
        <label>{t('imageOpt')}</label>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button className="btn-primary" type="submit">{t('publish')}</button>
      </form>
      <div className="post-grid">
        {posts.map((p) => (
          <article key={p.id} className="post-card">
            {p.image_url && <img src={p.image_url} alt={p.title} />}
            <div className="post-body">
              <h3>{p.title}</h3>
              <p>{p.content}</p>
              <button className="btn-ghost small danger" onClick={() => remove(p.id)}>{t('del')}</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

// Shrinks a chosen picture so it saves quickly (largest side 900px, JPEG).
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Photo is too big or not a picture.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Photo is too big or not a picture.'));
      img.onload = () => {
        const scale = Math.min(1, 900 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// Admin changes the name, phone, address and photo shown on the Contact page.
function ContactSettings() {
  const { t, tErr } = useLang();
  const [form, setForm] = useState({ name: '', phone: '', address: '', name_ur: '', address_ur: '', photo: '' });
  const [photoChanged, setPhotoChanged] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getContact()
      .then((c) => setForm({
        name: c.name || t('consultantName'),
        phone: c.phone || t('phoneValue'),
        address: c.address || t('addressValue'),
        name_ur: c.name_ur || 'محمد آصف جاوید ملک',
        address_ur: c.address_ur || 'محلہ بستی اللہ والی، مثالی پری کیڈٹ اسکول کے سامنے، نزد 15 چوک، چکوال، پنجاب، پاکستان',
        photo: c.photo || '',
      }))
      .catch((e) => setError(tErr(e.message)))
      .finally(() => setLoaded(true));
  }, []);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function pickPhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    setError('');
    try {
      const photo = await shrinkPhoto(file);
      setForm((f) => ({ ...f, photo }));
      setPhotoChanged(true);
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    setBusy(true);
    try {
      const payload = { name: form.name, phone: form.phone, address: form.address, name_ur: form.name_ur, address_ur: form.address_ur };
      if (photoChanged) payload.photo = form.photo;
      const saved = await api.saveContact(payload);
      setForm(saved);
      setPhotoChanged(false);
      setMessage(t('saved'));
    } catch (err) {
      setError(tErr(err.message));
    } finally {
      setBusy(false);
    }
  }

  if (!loaded) return <p className="muted">{t('loading')}</p>;

  return (
    <>
      <h2 className="section-title">{t('contactSettingsTitle')}</h2>
      <p className="muted">{t('contactSettingsNote')}</p>
      <form className="card-form" onSubmit={handleSubmit}>
        <label>{t('photo')}</label>
        {form.photo && <img className="contact-photo-preview" src={form.photo} alt={form.name} />}
        <input type="file" accept="image/*" onChange={pickPhoto} />
        {form.photo && (
          <button type="button" className="btn-ghost small danger"
            onClick={() => { setForm((f) => ({ ...f, photo: '' })); setPhotoChanged(true); }}>
            {t('removePhoto')}
          </button>
        )}
        <label>{t('consultant')} (English)</label>
        <input value={form.name} onChange={set('name')} dir="ltr" />
        <label>{t('consultant')} (اردو)</label>
        <input value={form.name_ur} onChange={set('name_ur')} dir="rtl" />
        <label>{t('phone')}</label>
        <input value={form.phone} onChange={set('phone')} dir="ltr" />
        <label>{t('address')} (English)</label>
        <textarea value={form.address} onChange={set('address')} rows={3} dir="ltr" />
        <label>{t('address')} (اردو)</label>
        <textarea value={form.address_ur} onChange={set('address_ur')} rows={3} dir="rtl" />
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button className="btn-primary" type="submit" disabled={busy}>{busy ? t('saving') : t('save')}</button>
      </form>
    </>
  );
}

// Admin only: people who subscribed for website news (name + mobile number).
function Subscribers() {
  const { t, tErr } = useLang();
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  function load() {
    api.getSubscribers().then(setRows).catch((e) => setError(tErr(e.message)));
  }
  useEffect(load, []);

  async function remove(id) {
    setError('');
    try { await api.deleteSubscriber(id); load(); } catch (err) { setError(tErr(err.message)); }
  }

  // WhatsApp needs the number in international form: 03001234567 -> 923001234567.
  const waNumber = (p) => {
    const d = String(p || '').replace(/[^\d]/g, '');
    return d.startsWith('0') ? `92${d.slice(1)}` : d;
  };

  return (
    <>
      {error && <p className="error">{error}</p>}
      {rows.length === 0 && <p className="muted">{t('noSubscribers')}</p>}
      {rows.length > 0 && (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>{t('fullNameShort')}</th><th>{t('phone')}</th><th>{t('subDate')}</th><th></th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td dir="ltr">{r.phone}</td>
                  <td dir="ltr">{String(r.created_at || '').slice(0, 10)}</td>
                  <td className="row-actions">
                    <a className="btn-primary small" href={`https://wa.me/${waNumber(r.phone)}`} target="_blank" rel="noreferrer">{t('whatsapp')}</a>
                    <button className="btn-ghost small danger" onClick={() => confirm(t('confirmDel')) && remove(r.id)}>{t('del')}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

// Admin changes their own password (the old one must be typed first).
function ChangePassword() {
  const { t, tErr } = useLang();
  const [form, setForm] = useState({ cur: '', next: '', again: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setMsg(''); setError('');
    if (form.next !== form.again) return setError(t('pwMismatch'));
    setBusy(true);
    try {
      await api.changePassword(form.cur, form.next);
      setForm({ cur: '', next: '', again: '' });
      setMsg(t('pwChanged'));
    } catch (err) {
      setError(tErr(err.message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card-form" onSubmit={submit} style={{ maxWidth: 420 }}>
      <label>{t('curPassword')}</label>
      <PasswordInput value={form.cur} onChange={set('cur')} required autoComplete="current-password" />
      <label>{t('newPassword')}</label>
      <PasswordInput value={form.next} onChange={set('next')} required minLength={8} autoComplete="new-password" />
      <label>{t('newPassword2')}</label>
      <PasswordInput value={form.again} onChange={set('again')} required minLength={8} autoComplete="new-password" />
      {error && <p className="error">{error}</p>}
      {msg && <p className="success">{msg}</p>}
      <button className="btn-primary" type="submit" disabled={busy}>{t('pwSave')}</button>
    </form>
  );
}

// Two-step login: after the password, a 6-digit code from a phone app
// (Google Authenticator). The Admin's own computer can be remembered.
function TwoStep() {
  const { t, tErr } = useLang();
  const [status, setStatus] = useState(null);
  const [stage, setStage] = useState('');           // '', 'password', 'scan', 'codes', 'off'
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [remember, setRemember] = useState(true);
  const [setup, setSetup] = useState(null);         // { qr, secret }
  const [codes, setCodes] = useState(null);         // backup codes to write down
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function load() { api.twofaStatus().then(setStatus).catch((e) => setError(tErr(e.message))); }
  useEffect(load, []);

  async function run(fn) {
    setError(''); setMsg(''); setBusy(true);
    try { await fn(); } catch (e) { setError(tErr(e.message)); } finally { setBusy(false); }
  }
  const reset = () => { setStage(''); setPassword(''); setCode(''); setSetup(null); };

  const codeInput = (
    <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" autoComplete="one-time-code"
      required dir="ltr" style={{ fontSize: '1.3rem', letterSpacing: '0.3em', textAlign: 'center' }} />
  );
  const notes = (<>{error && <p className="error">{error}</p>}{msg && <p className="success">{msg}</p>}</>);

  if (!status) return <div className="card-form" style={{ maxWidth: 520 }}>{error ? <p className="error">{error}</p> : t('loading')}</div>;

  if (codes) {
    return (
      <div className="card-form" style={{ maxWidth: 520 }}>
        <h3>{t('tfCodesTitle')}</h3>
        <p>{t('tfCodesNote')}</p>
        <pre dir="ltr" style={{ fontSize: '1.15rem', lineHeight: 1.8, background: '#f6f6f6', padding: '0.75rem', borderRadius: 8, columns: 2 }}>
          {codes.join('\n')}
        </pre>
        <button className="btn-ghost" type="button" onClick={() => window.print()}>{t('tfPrint')}</button>
        <button className="btn-primary" type="button" onClick={() => { setCodes(null); reset(); load(); }}>{t('tfCodesDone')}</button>
      </div>
    );
  }

  if (!status.enabled) {
    if (stage === 'password') {
      return (
        <form className="card-form" style={{ maxWidth: 520 }} onSubmit={(e) => { e.preventDefault(); run(async () => {
          setSetup(await api.twofaSetup(password)); setPassword(''); setStage('scan');
        }); }}>
          <h3>{t('tfStep1')}</h3>
          <label>{t('curPassword')}</label>
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
          {notes}
          <button className="btn-primary" type="submit" disabled={busy}>{t('tfNext')}</button>
          <button className="btn-ghost" type="button" onClick={reset}>{t('tfCancel')}</button>
        </form>
      );
    }
    if (stage === 'scan' && setup) {
      return (
        <form className="card-form" style={{ maxWidth: 520 }} onSubmit={(e) => { e.preventDefault(); run(async () => {
          const d = await api.twofaEnable(code.trim(), remember);
          if (d.trusted) setTrusted(d.trusted);
          setCodes(d.backup_codes);
        }); }}>
          <h3>{t('tfStep2')}</h3>
          <p>{t('tfScanNote')}</p>
          <img src={setup.qr} alt="QR" width="240" height="240" style={{ display: 'block', margin: '0 auto', background: '#fff' }} />
          <p className="muted" style={{ fontSize: '0.9rem' }}>{t('tfManual')}</p>
          <p dir="ltr" style={{ fontFamily: 'monospace', fontSize: '1.05rem', textAlign: 'center', wordBreak: 'break-all' }}>{setup.secret}</p>
          <h3>{t('tfStep3')}</h3>
          <label>{t('tfCode')}</label>
          {codeInput}
          <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ width: 'auto' }} />
            {t('tfRemember')}
          </label>
          {notes}
          <button className="btn-primary" type="submit" disabled={busy}>{t('tfTurnOn')}</button>
          <button className="btn-ghost" type="button" onClick={reset}>{t('tfCancel')}</button>
        </form>
      );
    }
    return (
      <div className="card-form" style={{ maxWidth: 520 }}>
        <h3>{t('tfTitle')}: <span className="error">{t('tfIsOff')}</span></h3>
        <p>{t('tfIntro')}</p>
        <p className="muted">{t('tfNeedApp')}</p>
        {notes}
        <button className="btn-primary" type="button" onClick={() => setStage('password')}>{t('tfStart')}</button>
      </div>
    );
  }

  if (stage === 'off') {
    return (
      <form className="card-form" style={{ maxWidth: 520 }} onSubmit={(e) => { e.preventDefault(); run(async () => {
        await api.twofaDisable(password, code.trim()); setTrusted(null); reset(); load(); setMsg(t('tfOffDone'));
      }); }}>
        <h3>{t('tfTurnOff')}</h3>
        <label>{t('curPassword')}</label>
        <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
        <label>{t('tfCodeOrBackup')}</label>
        {codeInput}
        {notes}
        <button className="btn-primary" type="submit" disabled={busy}>{t('tfTurnOff')}</button>
        <button className="btn-ghost" type="button" onClick={reset}>{t('tfCancel')}</button>
      </form>
    );
  }

  if (stage === 'newcodes') {
    return (
      <form className="card-form" style={{ maxWidth: 520 }} onSubmit={(e) => { e.preventDefault(); run(async () => {
        const d = await api.twofaBackupCodes(code.trim()); setCodes(d.backup_codes);
      }); }}>
        <h3>{t('tfNewCodes')}</h3>
        <label>{t('tfCode')}</label>
        {codeInput}
        {notes}
        <button className="btn-primary" type="submit" disabled={busy}>{t('tfNewCodes')}</button>
        <button className="btn-ghost" type="button" onClick={reset}>{t('tfCancel')}</button>
      </form>
    );
  }

  return (
    <div className="card-form" style={{ maxWidth: 520 }}>
      <h3>{t('tfTitle')}: <span className="success">{t('tfIsOn')}</span></h3>
      <p>{t('tfOnNote')}</p>
      <p>{getTrusted() ? t('tfThisTrusted') : t('tfThisNotTrusted')}</p>
      <p className="muted">{t('tfBackupLeft')} {status.backup_left}</p>
      {notes}
      <button className="btn-ghost" type="button" disabled={busy} onClick={() => confirm(t('tfForgetConfirm')) && run(async () => {
        const d = await api.twofaForgetDevices(true); setTrusted(d.trusted); setMsg(t('tfForgotten'));
      })}>{t('tfForget')}</button>
      <button className="btn-ghost" type="button" onClick={() => { setError(''); setMsg(''); setStage('newcodes'); }}>{t('tfNewCodes')}</button>
      <button className="btn-ghost danger" type="button" onClick={() => { setError(''); setMsg(''); setStage('off'); }}>{t('tfTurnOff')}</button>
    </div>
  );
}
