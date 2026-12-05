import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { useAuth } from '../AuthContext.jsx';
import { ProfileCard } from '../components/ui.jsx';
import { optLabel } from '../components/ProfileForm.jsx';
import { COUNTRIES, RELIGIONS, MARITAL } from '../options.js';

const EMPTY = {
  gender: '', min_age: '', max_age: '', country: '', state: '', city: '', tehsil: '', caste: '', religion: '',
  marital_status: '', education: '', occupation: '', employment_type: '', family_system: '', own_house: '', disability: '',
};
const ADVANCED = Object.keys(EMPTY).filter((k) => !['gender', 'min_age', 'max_age', 'city'].includes(k));

// Public search: anyone can see whether matching rishtas exist before registering.
// Photos are blurred and the village name, phone and address are never shown.
export default function Search() {
  const { t, tErr } = useLang();
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(() => ({ ...EMPTY, ...Object.fromEntries(params) }));
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function run(query) {
    setError('');
    setBusy(true);
    const clean = Object.fromEntries(Object.entries(query).filter(([, v]) => v !== ''));
    api.search(clean)
      .then(setRows)
      .catch((e) => setError(tErr(e.message)))
      .finally(() => setBusy(false));
  }
  useEffect(() => run(q), []); // eslint-disable-line react-hooks/exhaustive-deps

  function submit(e) {
    e.preventDefault();
    setParams(Object.fromEntries(Object.entries(q).filter(([, v]) => v !== '')));
    run(q);
  }

  const set = (f) => (e) => setQ({ ...q, [f]: e.target.value });
  const [advanced, setAdvanced] = useState(() => ADVANCED.some((k) => q[k]));
  const text = (f, label) => <div><label>{t(label)}</label><input value={q[f]} onChange={set(f)} /></div>;
  const pick = (f, label, choices) => (
    <div>
      <label>{t(label)}</label>
      <select value={q[f]} onChange={set(f)}>
        <option value="">{t('anyOpt')}</option>
        {choices.map(([v, l]) => <option key={v} value={v}>{t(l)}</option>)}
      </select>
    </div>
  );

  return (
    <div className="page">
      <h1 className="section-title">{t('searchTitle')}</h1>
      <p className="muted">{t('searchNote')}</p>
      <form className="card-form filter-bar" onSubmit={submit}>
        <div className="form-grid">
          <div>
            <label>{t('lookingFor')}</label>
            <select value={q.gender} onChange={set('gender')}>
              <option value="">{t('anyOpt')}</option>
              <option value="female">{t('bride')}</option>
              <option value="male">{t('groom')}</option>
            </select>
          </div>
          <div><label>{t('minAge')}</label><input type="number" min="16" max="90" value={q.min_age} onChange={set('min_age')} /></div>
          <div><label>{t('maxAge')}</label><input type="number" min="16" max="90" value={q.max_age} onChange={set('max_age')} /></div>
          <div><label>{t('city')}</label><input value={q.city} onChange={set('city')} /></div>
          {advanced && (
            <>
              {text('caste', 'caste')}
              {text('education', 'education')}
              {text('occupation', 'occupation')}
              {pick('employment_type', 'employmentType', [['government', 'empGovt'], ['private', 'empPrivate'], ['business', 'empBusiness']])}
              {pick('family_system', 'familySystem', [['joint', 'familyJoint'], ['separate', 'familySeparate']])}
              {pick('own_house', 'ownHouse', [['yes', 'yes'], ['no', 'no']])}
              {pick('disability', 'disability', [['no', 'no'], ['yes', 'yes']])}
              {text('state', 'state')}
              {text('tehsil', 'tehsil')}
              <div>
                <label>{t('religion')}</label>
                <select value={q.religion} onChange={set('religion')}>
                  <option value="">{t('anyOpt')}</option>
                  {RELIGIONS.map((r) => <option key={r} value={r}>{optLabel(t, r)}</option>)}
                </select>
              </div>
              <div>
                <label>{t('marital')}</label>
                <select value={q.marital_status} onChange={set('marital_status')}>
                  <option value="">{t('anyOpt')}</option>
                  {MARITAL.map((m) => <option key={m} value={m}>{optLabel(t, m, q.gender || 'male')}</option>)}
                </select>
              </div>
              <div>
                <label>{t('country')}</label>
                <select value={q.country} onChange={set('country')}>
                  <option value="">{t('anyCountry')}</option>
                  {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </>
          )}
        </div>
        <div className="row-actions">
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? t('loading') : t('find')}</button>
          <button className="btn-ghost" type="button" onClick={() => setAdvanced(!advanced)}>
            {advanced ? t('basicSearch') : t('advancedSearch')}
          </button>
        </div>
      </form>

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
      <div className="profile-grid public-results">
        {rows?.map((p) => <ProfileCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
