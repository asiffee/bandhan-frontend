import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { useAuth } from '../AuthContext.jsx';
import { ProfileCard } from '../components/ui.jsx';
import { optLabel } from '../components/ProfileForm.jsx';
import { RELIGIONS, MARITAL, EDUCATION_LEVELS, CASTE_GROUPS, CASTES, AGE_BANDS, PK_PROVINCES } from '../options.js';

// Basic search. Every box is optional: whatever is left on "Any" is not used.
const EMPTY = { gender: '', district: '', tehsil: '', town: '', religion: '', caste_group: '', caste: '', education: '', age: '', marital: '' };
const ALL_DISTRICTS = [...new Set(Object.values(PK_PROVINCES).flat())].sort();

export const EMPTY_SEARCH = EMPTY;

// The basic search boxes. Used on the Search page and on the Home page.
export function SearchForm({ q, setQ, onSubmit, onReset, busy }) {
  const { t } = useLang();
  const set = (f) => (e) => setQ({ ...q, [f]: e.target.value });
  const marital = q.marital ? q.marital.split(',') : [];
  const toggleMarital = (m) => {
    const next = marital.includes(m) ? marital.filter((x) => x !== m) : [...marital, m];
    setQ({ ...q, marital: next.join(',') });
  };
  const gender = q.gender || 'male';
  const pick = (f, label, choices) => (
    <div>
      <label>{t(label)}</label>
      <select value={q[f]} onChange={set(f)}>
        <option value="">{t('anyOpt')}</option>
        {choices.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );

  return (
      <form className="card-form filter-bar" onSubmit={onSubmit}>
        <div className="form-grid">
          {pick('gender', 'lookingFor', [['female', t('bride')], ['male', t('groom')]])}
          <div>
            <label>{t('district')}</label>
            <input list="search-districts" value={q.district} onChange={set('district')} placeholder={t('anyOpt')} />
            <datalist id="search-districts">{ALL_DISTRICTS.map((d) => <option key={d} value={d} />)}</datalist>
          </div>
          <div><label>{t('tehsil')}</label><input value={q.tehsil} onChange={set('tehsil')} placeholder={t('anyOpt')} /></div>
          <div><label>{t('town')}</label><input value={q.town} onChange={set('town')} placeholder={t('anyOpt')} /></div>
          {pick('religion', 'religion', RELIGIONS.map((r) => [r, optLabel(t, r)]))}
          <div>
            <label>{t('caste')}</label>
            <select
              value={q.caste ? q.caste : q.caste_group ? `g:${q.caste_group}` : ''}
              onChange={(e) => {
                const v = e.target.value;
                if (v.startsWith('g:')) setQ({ ...q, caste_group: v.slice(2), caste: '' });
                else setQ({ ...q, caste: v, caste_group: '' });
              }}
            >
              <option value="">{t('anyOpt')}</option>
              {CASTE_GROUPS.map((g) => (
                <optgroup key={g} label={t(`cg.${g}`)}>
                  <option value={`g:${g}`}>{t(g === 'zamindar' ? 'anyZamindar' : 'anyDastkar')}</option>
                  {CASTES[g].map((c) => <option key={c} value={c}>{t(`z.${c}`)}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          {pick('education', 'education', EDUCATION_LEVELS.map((o) => [o, optLabel(t, o)]))}
          {pick('age', 'ageGroup', AGE_BANDS.map((b) => [b, `${b.replace('-', ' – ')} ${t('years')}`]))}
          <div className="full-row">
            <label>{t('marital')} <span className="muted small">({t('maritalAny')})</span></label>
            <div className="check-row">
              {MARITAL.map((m) => (
                <label key={m} className="check">
                  <input type="checkbox" checked={marital.includes(m)} onChange={() => toggleMarital(m)} />
                  {optLabel(t, m, gender)}
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="row-actions">
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? t('loading') : t('find')}</button>
          <button className="btn-ghost" type="button" onClick={onReset}>{t('clearFilters')}</button>
        </div>
      </form>
  );
}

export default function Search() {
  const { t, tErr } = useLang();
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(() => ({ ...EMPTY, ...Object.fromEntries(params) }));
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const clean = (query) => Object.fromEntries(Object.entries(query).filter(([, v]) => v !== ''));
  function run(query) {
    setError('');
    setBusy(true);
    api.search(clean(query))
      .then(setRows)
      .catch((e) => setError(tErr(e.message)))
      .finally(() => setBusy(false));
  }
  useEffect(() => run(q), []); // eslint-disable-line react-hooks/exhaustive-deps

  function submit(e) {
    e.preventDefault();
    setParams(clean(q));
    run(q);
  }
  function reset() {
    setQ(EMPTY);
    setParams({});
    run(EMPTY);
  }

  return (
    <div className="page">
      <h1 className="section-title">{t('searchTitle')}</h1>
      <p className="muted">{t('searchNote')}</p>
      <SearchForm q={q} setQ={setQ} onSubmit={submit} onReset={reset} busy={busy} />

      {error && <p className="error">{error}</p>}
      {rows && (
        <p className="muted">{rows.length === 0 ? t('noResults') : `${t('resultsFound')}: ${rows.length}`}</p>
      )}
      {!user && rows && rows.length > 0 && (
        <div className="hero-actions search-cta">
          <span>{t('joinToContact')}</span>
          <Link className="btn-primary" to="/register">{t('heroRegister')}</Link>
        </div>
      )}
      <div className={user ? 'profile-grid' : 'profile-grid public-results'}>
        {rows?.map((p) => <ProfileCard key={p.id} p={p} showStatus={false} />)}
      </div>
    </div>
  );
}
