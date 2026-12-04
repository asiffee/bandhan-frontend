import { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext.jsx';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { PROPOSAL_STATUSES } from '../options.js';
import { Tabs, StatusBadge, ProfileCard } from '../components/ui.jsx';
import ProfileForm, { emptyProfile, toForm, toFormData } from '../components/ProfileForm.jsx';

export default function MatchmakerDashboard() {
  const { user } = useAuth();
  const { t } = useLang();
  const [tab, setTab] = useState('add');

  return (
    <div className="page">
      <h1>{t('mmPanel')}</h1>
      <p className="muted">{t('welcome')}, {user?.full_name}.</p>
      <Tabs
        tabs={[['add', t('addProfile')], ['list', t('allProfiles')], ['suggest', t('suggest')], ['mine', t('mySuggestions')]]}
        active={tab}
        onChange={setTab}
      />
      {tab === 'add' && <AddProfile onDone={() => setTab('list')} />}
      {tab === 'list' && <ProfileList />}
      {tab === 'suggest' && <Suggest />}
      {tab === 'mine' && <ProposalList canDelete />}
    </div>
  );
}

export function AddProfile({ onDone, initial, profileId }) {
  const { t, tErr } = useLang();
  const [values, setValues] = useState(initial ? toForm(initial) : emptyProfile);
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (profileId) await api.updateProfile(profileId, toFormData(values, photo));
      else await api.createProfile(toFormData(values, photo));
      onDone?.();
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <ProfileForm values={values} onChange={setValues} onPhoto={setPhoto} />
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
