import { optLabel, heightLabel } from './ProfileForm.jsx';
import { useEffect, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { isKnownEducation, casteGroupOf, placeKey } from '../options.js';

export function StatusBadge({ status }) {
  const { t } = useLang();
  if (!status) return null;
  return <span className={`badge ${status}`}>{t(`st.${status}`)}</span>;
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(([key, label]) => (
        <button key={key} className={key === active ? 'tab active' : 'tab'} onClick={() => onChange(key)}>
          {label}
        </button>
      ))}
    </div>
  );
}

// One profile shown as a card. Fields that are empty/hidden are skipped.
export function ProfileCard({ p, children, showStatus }) {
  const { t } = useLang();
  const opt = (v) => (v ? optLabel(t, v, p.gender) : null);
  const num = (v) => (v === null || v === undefined || v === '' ? null : v);
  const hasSplit = [p.sisters_married, p.sisters_single, p.brothers_married, p.brothers_single].some((v) => num(v) !== null);
  // Each place name once. In Pakistan the city alone is enough ("Chakwal");
  // abroad the province/state and country are added, so India's Punjab is not
  // read as Pakistan's.
  const seen = new Set();
  const inPakistan = !p.country || p.country === 'Pakistan';
  const place = [p.village || (p.from_village ? t('villageWord') : null), p.town, p.tehsil, p.city,
    ...(inPakistan ? [] : [p.state, p.country])]
    .filter((v) => {
      const k = placeKey(v);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .join('، ');
  const rows = [
    [t('fatherName'), p.father_name],
    [t('motherName'), p.mother_name],
    [t('caste'), p.caste && casteGroupOf(p.caste) ? t(`z.${p.caste}`) : p.caste],
    [t('religion'), opt(p.religion)],
    [t('marital'), opt(p.marital_status)],
    [t('sons'), num(p.sons_count)],
    [t('daughters'), num(p.daughters_count)],
    [t('education'), p.education && isKnownEducation(p.education) ? opt(p.education) : p.education],
    [t('educationSubject'), p.education_subject],
    [t('nationality'), [p.nationality, p.second_nationality].filter(Boolean).join(' + ')],
    [t('occupation'), p.occupation],
    [t('employmentType'), p.employment_type ? t({ government: 'empGovt', private: 'empPrivate', business: 'empBusiness' }[p.employment_type]) : null],
    [t('govtScale'), p.govt_scale],
    [t('monthlyIncome'), p.monthly_income],
    [t('height'), p.height],
    [t('location'), place],
    [t('address'), p.address],
    [t('phone'), p.phone ? <span dir="ltr" className="ltr-number">{p.phone}</span> : null],
    ...(hasSplit
      ? [
          [t('sistersMarried'), num(p.sisters_married)],
          [t('sistersSingle'), num(p.sisters_single)],
          [t('brothersMarried'), num(p.brothers_married)],
          [t('brothersSingle'), num(p.brothers_single)],
        ]
      : [[t('sisters'), p.sisters_count], [t('brothers'), p.brothers_count]]),
    [t('fatherAlive'), p.father_alive ? t(p.father_alive) : null],
    [t('motherAlive'), p.mother_alive ? t(p.mother_alive) : null],
    p.family_system
      ? [t('familySystem'), p.family_system === 'joint' ? t('familyJoint') : t('familySeparate')]
      : [t('household'), p.household_members],
    [t('ownHouse'), p.own_house ? t(p.own_house) : null],
    [t('disability'), p.disability ? t(p.disability) : null],
    [t('about'), p.about],
    [t('partnerPref'), p.partner_pref],
  ].filter(([, v]) => v !== null && v !== undefined && v !== '');
  const prefs = prefRows(t, p);

  return (
    <div className="profile-card">
      <PhotoGallery photos={p.photos || (p.photo_url ? [p.photo_url] : [])} name={p.full_name} />
      {p.photos_blurred && <p className="muted small">{t('photoBlurredNote')}</p>}
      <h3>
        {p.full_name} {showStatus && <StatusBadge status={p.status} />}
      </h3>
      <p className="who">
        {p.gender === 'male' ? t('groom') : t('bride')}
        {p.age ? ` · ${p.age} ${t('years')}` : ''}
      </p>
      {rows.map(([label, value]) => (
        <p key={label}><b>{label}:</b> {value}</p>
      ))}
      {prefs.length > 0 && (
        <div className="pref-box">
          <h4>{t('partnerPref')}</h4>
          {prefs.map(([label, value]) => <p key={label}><b>{label}:</b> {value}</p>)}
        </div>
      )}
      {children}
    </div>
  );
}

// A profile's pictures: the main one, small ones under it, and a tap opens
// them big (whole screen on a phone or a computer).
export function PhotoGallery({ photos, name }) {
  const [open, setOpen] = useState(-1);
  if (!photos || !photos.length) return null;
  return (
    <>
      <button type="button" className="gallery-main" onClick={() => setOpen(0)} aria-label={name}>
        <img src={photos[0]} alt={name} />
        {photos.length > 1 && <span className="gallery-count">1 / {photos.length}</span>}
      </button>
      {photos.length > 1 && (
        <div className="gallery-thumbs">
          {photos.map((src, i) => (
            <button type="button" key={src} onClick={() => setOpen(i)}><img src={src} alt="" /></button>
          ))}
        </div>
      )}
      {open >= 0 && <Lightbox photos={photos} start={open} onClose={() => setOpen(-1)} />}
    </>
  );
}

function Lightbox({ photos, start, onClose }) {
  const [i, setI] = useState(start);
  const n = photos.length;
  const prev = () => setI((v) => (v - 1 + n) % n);
  const next = () => setI((v) => (v + 1) % n);
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = overflow; };
  }, []);
  // Swipe left / right on a phone.
  let startX = null;
  return (
    <div className="lightbox" onClick={onClose}
      onTouchStart={(e) => { startX = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        startX = null;
      }}>
      <img src={photos[i]} alt="" onClick={(e) => e.stopPropagation()} />
      <button type="button" className="lb-close" onClick={onClose} aria-label="Close">×</button>
      {n > 1 && (
        <>
          <button type="button" className="lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">‹</button>
          <button type="button" className="lb-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">›</button>
          <span className="lb-count">{i + 1} / {n}</span>
        </>
      )}
    </div>
  );
}

// "Kaisa rishta chahiye" in words, for a profile card.
function prefRows(t, p) {
  const any = t('prefAny');
  const show = (v, fn) => (!v ? null : v === 'any' ? any : fn ? fn(v) : v);
  const range = (a, b, fn) => {
    if (!a && !b) return null;
    if ((a === 'any' || !a) && (b === 'any' || !b)) return any;
    const from = a && a !== 'any' ? fn(a) : '…';
    const to = b && b !== 'any' ? fn(b) : '…';
    return `${from} – ${to}`;
  };
  const caste = (v) => (v === 'same' ? t('prefSameCaste') : v.startsWith('group:') ? t('prefAnyOf').replace('{g}', t(`cg.${v.slice(6)}`)) : t(`z.${v}`) === `z.${v}` ? v : t(`z.${v}`));
  const list = (v, fn) => v.split(',').map(fn).join('، ');
  const emp = { government: 'empGovt', private: 'empPrivate', business: 'empBusiness' };
  return [
    [t('prefAge'), range(p.pref_age_min, p.pref_age_max, (v) => `${v} ${t('years')}`)],
    [t('prefEducation'), show(p.pref_education, (v) => optLabel(t, v))],
    [t('prefHeight'), range(p.pref_height_min, p.pref_height_max, (v) => heightLabel(t, v))],
    [t('prefComplexion'), show(p.pref_complexion, (v) => list(v, (x) => t(`cx.${x}`)))],
    [t('prefEmployment'), show(p.pref_employment, (v) => list(v, (x) => t(emp[x] || x)))],
    [t('prefCaste'), show(p.pref_caste, caste)],
    // Same country as the person's own (Pakistan by default) goes without saying.
    [t('prefCountry'), p.pref_country && p.pref_country === (p.country || 'Pakistan') ? null : show(p.pref_country)],
    [t('prefCityShort'), p.pref_city || null],
  ].filter(([, v]) => v);
}
