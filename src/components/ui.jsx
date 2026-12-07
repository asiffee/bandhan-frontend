import { optLabel } from './ProfileForm.jsx';
import { useLang } from '../i18n.jsx';
import { EDUCATION, casteGroupOf } from '../options.js';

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
  const place = [p.village || (p.from_village ? t('villageWord') : null), p.town, p.tehsil, p.city, p.state, p.country].filter(Boolean).join('، ');
  const rows = [
    [t('fatherName'), p.father_name],
    [t('motherName'), p.mother_name],
    [t('caste'), p.caste && casteGroupOf(p.caste) ? t(`z.${p.caste}`) : p.caste],
    [t('casteGroup'), p.caste_group ? t(`cg.${p.caste_group}`) : null],
    [t('religion'), opt(p.religion)],
    [t('marital'), opt(p.marital_status)],
    [t('sons'), num(p.sons_count)],
    [t('daughters'), num(p.daughters_count)],
    [t('education'), p.education && EDUCATION.includes(p.education) ? opt(p.education) : p.education],
    [t('nationality'), [p.nationality, p.second_nationality].filter(Boolean).join(' + ')],
    [t('occupation'), p.occupation],
    [t('employmentType'), p.employment_type ? t({ government: 'empGovt', private: 'empPrivate', business: 'empBusiness' }[p.employment_type]) : null],
    [t('govtScale'), p.govt_scale],
    [t('monthlyIncome'), p.monthly_income],
    [t('height'), p.height],
    [t('location'), place],
    [t('address'), p.address],
    [t('phone'), p.phone],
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

  return (
    <div className="profile-card">
      {p.photo_url && <img src={p.photo_url} alt={p.full_name} />}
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
      {children}
    </div>
  );
}
