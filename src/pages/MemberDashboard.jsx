import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { COUNTRIES } from '../options.js';
import { Tabs, StatusBadge, ProfileCard } from '../components/ui.jsx';
import ProfileForm, { toForm, toFormData } from '../components/ProfileForm.jsx';

export default function MemberDashboard() {
  const { t, tErr } = useLang();
  const [tab, setTab] = useState('me');
  const [me, setMe] = useState(null);
  const [error, setError] = useState('');

  function loadMe() {
    api.getMyProfile().then(setMe).catch((e) => setError(tErr(e.message)));
  }
  useEffect(loadMe, []);

  const approved = me?.status === 'approved';

  return (
    <div className="page">
      <h1>{t('memberPanel')}</h1>
      {error && <p className="error">{error}</p>}
      {me && (
        <p className={`status-box ${me.status}`}>
          <StatusBadge status={me.status} />{' '}
          {me.status === 'approved' ? t('statusApprovedMsg') : me.status === 'rejected' ? t('statusRejectedMsg') : t('statusPendingMsg')}
        </p>
      )}
      <Tabs
        tabs={[['me', t('myProfile')], ...(approved ? [['search', t('search')], ['requests', t('requests')]] : [])]}
        active={tab}
        onChange={setTab}
      />
      {tab === 'me' && me && <MyProfile me={me} onSaved={loadMe} />}
      {tab === 'search' && approved && <Search />}
      {tab === 'requests' && approved && <Requests />}
    </div>
  );
}

function MyProfile({ me, onSaved }) {
  const { t, tErr } = useLang();
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(toForm(me));
  const [photo, setPhoto] = useState(null);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  async function save(e) {
    e.preventDefault();
    setError('');
    try {
      await api.updateMyProfile(toFormData(values, photo));
      setMsg(t('saved'));
      setEditing(false);
      onSaved();
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  if (!editing) {
    return (
      <div className="profile-grid single">
        <ProfileCard p={me}>
          {msg && <p className="success">{msg}</p>}
          <button className="btn-ghost small" onClick={() => { setValues(toForm(me)); setEditing(true); }}>{t('edit')}</button>
        </ProfileCard>
      </div>
    );
  }
  return (
    <form className="card-form" onSubmit={save}>
      <p className="muted">{t('editNote')}</p>
      <ProfileForm values={values} onChange={setValues} onPhoto={setPhoto} />
      {error && <p className="error">{error}</p>}
      <div className="row-actions">
        <button className="btn-primary" type="submit">{t('save')}</button>
        <button className="btn-ghost" type="button" onClick={() => setEditing(false)}>{t('cancel')}</button>
      </div>
    </form>
  );
}

function Search() {
  const { t, tErr } = useLang();
  const [q, setQ] = useState({ min_age: '', max_age: '', country: '', city: '' });
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  function run(e) {
    e?.preventDefault();
    setError('');
    api.browse(q).then(setRows).catch((err) => setError(tErr(err.message)));
  }
  useEffect(run, []);

  async function request(id) {
    try {
      await api.sendInterest(id);
      setRows((list) => list.map((p) => (p.id === id ? { ...p, my_request: 'pending' } : p)));
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  const set = (f) => (e) => setQ({ ...q, [f]: e.target.value });

  return (
    <>
      <form className="card-form filter-bar" onSubmit={run}>
        <div className="form-grid">
          <div><label>{t('minAge')}</label><input type="number" value={q.min_age} onChange={set('min_age')} /></div>
          <div><label>{t('maxAge')}</label><input type="number" value={q.max_age} onChange={set('max_age')} /></div>
          <div>
            <label>{t('country')}</label>
            <select value={q.country} onChange={set('country')}>
              <option value="">{t('anyCountry')}</option>
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div><label>{t('city')}</label><input value={q.city} onChange={set('city')} /></div>
        </div>
        <button className="btn-primary" type="submit">{t('find')}</button>
      </form>
      <p className="muted small">{t('privacyNote')}</p>
      {error && <p className="error">{error}</p>}
      {rows && rows.length === 0 && <p>{t('noResults')}</p>}
      <div className="profile-grid">
        {rows?.map((p) => (
          <ProfileCard key={p.id} p={p}>
            {p.my_request ? (
              <p className="success">{t('requestSent')} · <StatusBadge status={p.my_request} /></p>
            ) : (
              <button className="btn-primary small" onClick={() => request(p.id)}>{t('sendRequest')}</button>
            )}
          </ProfileCard>
        ))}
      </div>
    </>
  );
}

function Requests() {
  const { t, tErr } = useLang();
  const [data, setData] = useState({ received: [], sent: [] });
  const [error, setError] = useState('');

  function load() {
    api.getMyProposals().then(setData).catch((e) => setError(tErr(e.message)));
  }
  useEffect(load, []);

  async function respond(id, action) {
    try {
      await api.respondProposal(id, action);
      load();
    } catch (err) {
      setError(tErr(err.message));
    }
  }

  const item = (r, canAnswer) => (
    <div key={r.id} className="profile-card">
      <h3>{r.other_name} <StatusBadge status={r.status} /></h3>
      <p>{r.other_age ? `${r.other_age} ${t('years')}` : ''} {r.other_city ? `· ${r.other_city}` : ''}</p>
      {r.other_education && <p>{t('education')}: {r.other_education}</p>}
      {r.kind === 'suggestion' && <p className="muted">{t('byMatchmaker')}</p>}
      {r.note && <p className="muted">{r.note}</p>}
      {canAnswer && r.status === 'pending' && (
        <div className="row-actions">
          <button className="btn-primary small" onClick={() => respond(r.id, 'accept')}>{t('accept')}</button>
          <button className="btn-ghost small" onClick={() => respond(r.id, 'reject')}>{t('decline')}</button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {error && <p className="error">{error}</p>}
      <h2 className="section-title">{t('received')}</h2>
      {data.received.length === 0 && <p className="muted">{t('noRequests')}</p>}
      <div className="profile-grid">{data.received.map((r) => item(r, true))}</div>
      <h2 className="section-title">{t('sent')}</h2>
      {data.sent.length === 0 && <p className="muted">{t('noRequests')}</p>}
      <div className="profile-grid">{data.sent.map((r) => item(r, false))}</div>
    </>
  );
}
