import { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { PROPOSAL_STATUSES } from '../options.js';
import { Tabs, StatusBadge, ProfileCard } from '../components/ui.jsx';
import ProfileForm, { emptyProfile, toForm, toFormData, photosOf } from '../components/ProfileForm.jsx';

export default function MatchmakerDashboard() {
  const { user } = useAuth();
  const { t } = useLang();
  const [tab, setTab] = useState('add');
  const [needsDetails, setNeedsDetails] = useState(false);

  // Matchmakers who have not added their photo, village/city and district yet
  // are taken straight to "My Details".
  useEffect(() => {
    api.getMyDetails()
      .then((d) => {
        if (!d.photo_url || !d.gender || !d.city || !d.district) { setNeedsDetails(true); setTab('details'); }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="page">
      <h1>{t('mmPanel')}</h1>
      <p className="muted">{t('welcome')}, {user?.full_name}.</p>
      <Tabs
        tabs={[['details', t('myDetails')], ['add', t('addProfile')], ['list', t('allProfiles')], ['suggest', t('suggest')], ['mine', t('mySuggestions')], ['mms', t('mmListTab')]]}
        active={tab}
        onChange={setTab}
      />
      {tab === 'details' && <MyDetails needed={needsDetails} onSaved={() => setNeedsDetails(false)} />}
      {tab === 'add' && <AddProfile onDone={() => setTab('list')} />}
      {tab === 'list' && <ProfileList />}
      {tab === 'suggest' && <Suggest />}
      {tab === 'mine' && <ProposalList canDelete />}
      {tab === 'mms' && <MatchmakerList />}
    </div>
  );
}

// All approved Matchmakers with their details (Members never see this).
function MatchmakerList() {
  const { t, tErr } = useLang();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api.getMatchmakers().then(setRows).catch((e) => setError(tErr(e.message)));
  }, []);
  if (error) return <p className="error">{error}</p>;
  if (!rows) return <p className="muted">{t('loading')}</p>;
  return (
    <>
      <p className="muted">{t('mmListNote')}</p>
      {rows.length === 0 && <p className="muted">{t('noResults')}</p>}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>{t('photo')}</th><th>{t('fullNameShort')}</th><th>{t('mmGender')}</th><th>{t('phone')}</th><th>{t('cityVillage')}</th><th>{t('district')}</th></tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id}>
                <td>{m.photo_url ? <a href={m.photo_url} target="_blank" rel="noreferrer"><img className="account-thumb" src={m.photo_url} alt="" /></a> : '—'}</td>
                <td>{m.full_name}</td>
                <td>{m.gender === 'male' ? t('maleOpt') : m.gender === 'female' ? t('femaleOpt') : '—'}</td>
                <td dir="ltr">{m.phone ? <a href={`tel:${m.phone.replace(/[^+\d]/g, '')}`}>{m.phone}</a> : '—'}</td>
                <td>{m.city || '—'}</td>
                <td>{m.district || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// The Matchmaker's own photo, village/city and district. Only the Admin sees these.
function MyDetails({ needed, onSaved }) {
  const { t, tErr } = useLang();
  const [form, setForm] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getMyDetails()
      .then((d) => setForm({ phone: d.phone || '', gender: d.gender || '', city: d.city || '', district: d.district || '', photo_url: d.photo_url || '' }))
      .catch((e) => setError(tErr(e.message)));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('phone', form.phone);
      fd.append('gender', form.gender);
      fd.append('city', form.city);
      fd.append('district', form.district);
      if (photo) fd.append('photo', photo);
      const d = await api.saveMyDetails(fd);
      setForm({ phone: d.phone || '', gender: d.gender || '', city: d.city || '', district: d.district || '', photo_url: d.photo_url || '' });
      setPhoto(null);
      setMessage(t('detailsSaved'));
      onSaved?.();
    } catch (err) {
      setError(tErr(err.message));
    } finally {
      setBusy(false);
    }
  }

  if (!form) return error ? <p className="error">{error}</p> : <p className="muted">{t('loading')}</p>;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const photoSrc = form.photo_url && form.photo_url.startsWith('/') ? `${import.meta.env.VITE_API_URL || ''}${form.photo_url}` : form.photo_url;
  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <p className={needed ? 'error' : 'muted'}>{t('detailsNeeded')}</p>
      <label>{t('yourPhoto')}</label>
      {photoSrc && <img className="contact-photo-preview" src={photoSrc} alt="" />}
      <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={(e) => setPhoto(e.target.files[0] || null)} required={!form.photo_url} />
      <label>{t('phone')}</label>
      <input value={form.phone} onChange={set('phone')} dir="ltr" />
      <label>{t('mmGender')}</label>
      <select value={form.gender} onChange={set('gender')} required>
        <option value="">{t('choose')}</option>
        <option value="male">{t('maleOpt')}</option>
        <option value="female">{t('femaleOpt')}</option>
      </select>
      <label>{t('cityVillage')}</label>
      <input value={form.city} onChange={set('city')} required />
      <label>{t('district')}</label>
      <input value={form.district} onChange={set('district')} required />
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
      <button className="btn-primary" type="submit" disabled={busy}>{busy ? t('saving') : t('save')}</button>
    </form>
  );
}

export function AddProfile({ onDone, initial, profileId }) {
  const { t, tErr } = useLang();
  const [values, setValues] = useState(initial ? toForm(initial) : emptyProfile);
  const [photos, setPhotos] = useState(photosOf(initial));
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (profileId) await api.updateProfile(profileId, toFormData(values, photos));
      else await api.createProfile(toFormData(values, photos));
      onDone?.();
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <ProfileForm values={values} onChange={setValues} photos={photos} onPhotos={setPhotos} />
      {error && <p className="error">{error}</p>}
      <div className="row-actions">
        <button className="btn-primary" type="submit">{t('saveProfile')}</button>
        {profileId && <button className="btn-ghost" type="button" onClick={onDone}>{t('cancel')}</button>}
      </div>
    </form>
  );
}

function ProfileList() {
  const { user } = useAuth();
  const { t, tErr } = useLang();
  const [profiles, setProfiles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  function load() {
    api.getProfiles().then(setProfiles).catch((e) => setError(tErr(e.message)));
  }
  useEffect(load, []);

  async function remove(id) {
    if (!confirm(t('confirmDel'))) return;
    try {
      await api.deleteProfile(id);
      load();
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  if (editing) {
    return <AddProfile initial={editing} profileId={editing.id} onDone={() => { setEditing(null); load(); }} />;
  }

  return (
    <>
      <p className="muted">{t('hiddenNote')}</p>
      {error && <p className="error">{error}</p>}
      <div className="profile-grid">
        {profiles.map((p) => {
          const mine = p.matchmaker_id === user.id && !p.member_id;
          return (
            <ProfileCard key={p.id} p={p} showStatus={mine}>
              {mine && (
                <div className="row-actions">
                  <button className="btn-ghost small" onClick={() => setEditing(p)}>{t('edit')}</button>
                  <button className="btn-ghost small danger" onClick={() => remove(p.id)}>{t('del')}</button>
                </div>
              )}
            </ProfileCard>
          );
        })}
      </div>
    </>
  );
}

export function Suggest() {
  const { t, tErr } = useLang();
  const [profiles, setProfiles] = useState([]);
  const [base, setBase] = useState('');
  const [matches, setMatches] = useState([]);
  const [notes, setNotes] = useState({});
  const [done, setDone] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    api.getProfiles().then((rows) => setProfiles(rows.filter((p) => p.status === 'approved'))).catch((e) => setError(tErr(e.message)));
  }, []);

  useEffect(() => {
    setMatches([]);
    if (base) api.getMatches(base).then(setMatches).catch((e) => setError(tErr(e.message)));
  }, [base]);

  async function suggest(toId) {
    setError('');
    try {
      await api.suggest(base, toId, notes[toId] || '');
      setDone((d) => ({ ...d, [toId]: true }));
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  return (
    <>
      <div className="card-form">
        <label>{t('pickProfile')}</label>
        <select value={base} onChange={(e) => setBase(e.target.value)}>
          <option value="">{t('choose')}</option>
          {profiles.map((p) => (
            <option key={p.id} value={p.id}>
              {p.full_name} ({p.gender === 'male' ? t('groom') : t('bride')}{p.age ? `, ${p.age}` : ''}{p.city ? `, ${p.city}` : ''})
            </option>
          ))}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      {base && <h2 className="section-title">{t('bestMatches')}</h2>}
      <div className="profile-grid">
        {matches.map((m) => (
          <div key={m.id} className="profile-card">
            {m.photo_url && <img src={m.photo_url} alt={m.full_name} />}
            <h3>{m.full_name} <span className="badge approved">{t('score')} {m.score}%</span></h3>
            <p>{m.age ? `${m.age} ${t('years')}` : ''} {m.city ? `· ${m.city}` : ''}</p>
            {m.religion && <p>{t('religion')}: {t(`opt.${m.religion}`)}</p>}
            {m.education && <p>{t('education')}: {m.education}</p>}
            {done[m.id] ? (
              <p className="success">{t('suggested')}</p>
            ) : (
              <>
                <input className="note-input" placeholder={t('notePh')} value={notes[m.id] || ''} onChange={(e) => setNotes({ ...notes, [m.id]: e.target.value })} />
                <button className="btn-primary small" onClick={() => suggest(m.id)}>{t('suggestBtn')}</button>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

// List of rishta requests / suggestions with a status picker.
export function ProposalList({ canDelete }) {
  const { t, tErr } = useLang();
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  function load() {
    api.getProposals().then(setRows).catch((e) => setError(tErr(e.message)));
  }
  useEffect(load, []);

  async function setStatus(id, status) {
    try { await api.setProposalStatus(id, status); load(); } catch (err) { setError(tErr(err.message)); }
  }
  async function remove(id) {
    if (!confirm(t('confirmDel'))) return;
    try { await api.deleteProposal(id); load(); } catch (err) { setError(tErr(err.message)); }
  }

  return (
    <>
      {error && <p className="error">{error}</p>}
      {rows.length === 0 && <p className="muted">{t('noRequests')}</p>}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>{t('from')}</th><th>{t('to')}</th><th>{t('role')}</th><th>{t('status')}</th><th></th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.a_name} {r.a_age ? `(${r.a_age})` : ''}</td>
                <td>{r.b_name} {r.b_age ? `(${r.b_age})` : ''}</td>
                <td>{t(r.kind)}{r.mm_name ? ` · ${r.mm_name}` : ''}{r.note ? <div className="muted small">{r.note}</div> : null}</td>
                <td>
                  <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value)}>
                    {PROPOSAL_STATUSES.map((s) => <option key={s} value={s}>{t(`st.${s}`)}</option>)}
                  </select>
                </td>
                <td>{canDelete && <button className="btn-ghost small danger" onClick={() => remove(r.id)}>{t('del')}</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
