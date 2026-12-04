import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { Tabs, StatusBadge, ProfileCard } from '../components/ui.jsx';
import { AddProfile, Suggest, ProposalList } from './MatchmakerDashboard.jsx';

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
          ['profiles', t('profilesTab')], ['accounts', t('accountsTab')], ['add', t('addProfile')],
          ['suggest', t('suggest')], ['proposals', t('proposalsTab')], ['posts', t('postsTab')],
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === 'profiles' && <Profiles onChange={loadStats} />}
      {tab === 'accounts' && <Accounts onChange={loadStats} />}
      {tab === 'add' && <AddProfile onDone={() => setTab('profiles')} />}
      {tab === 'suggest' && <Suggest />}
      {tab === 'proposals' && <ProposalList canDelete />}
      {tab === 'posts' && <Posts />}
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
            <tr><th>{t('fullNameShort')}</th><th>{t('username')}</th><th>{t('phone')}</th><th>{t('role')}</th><th>{t('status')}</th><th></th></tr>
          </thead>
          <tbody>
            {shown.map((u) => (
              <tr key={u.id}>
                <td>{u.full_name}</td>
                <td>{u.username}</td>
                <td>{u.phone || '—'}</td>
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
