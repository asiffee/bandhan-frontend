import { useState } from 'react';
import { useLang } from '../i18n.jsx';
import { RELIGIONS, MARITAL, COUNTRIES, PK_PROVINCES, EDUCATION, isKnownEducation, CASTE_GROUPS, CASTES, casteGroupOf, hasChildrenQuestion,
  PREF_EDUCATION, COMPLEXIONS, EMPLOYMENTS, HEIGHTS, PREF_AGES } from '../options.js';

export const emptyProfile = {
  gender: 'male', full_name: '', father_name: '', mother_name: '', age: '', caste: '', religion: '',
  country: 'Pakistan', state: '', city: '', town: '', tehsil: '', caste_group: '', village: '', address: '', education: '', education_subject: '',
  occupation: '', height: '', marital_status: '', sisters_count: '', brothers_count: '',
  sisters_married: '', sisters_single: '', brothers_married: '', brothers_single: '', sons_count: '', daughters_count: '',
  father_alive: 'yes', mother_alive: 'yes', household_members: '', phone: '', about: '', partner_pref: '',
  show_photo: 'no', disability: 'no', family_system: '', own_house: '', employment_type: '', govt_scale: '', monthly_income: '',
  nationality: 'Pakistan', second_nationality: '',
  pref_age_min: '', pref_age_max: '', pref_education: '', pref_height_min: '', pref_height_max: '',
  pref_complexion: '', pref_employment: '', pref_caste: '', pref_city: '', pref_country: '',
};

// Turns a saved profile into form values (empty strings instead of null).
export function toForm(p) {
  const out = { ...emptyProfile };
  Object.keys(emptyProfile).forEach((k) => {
    if (p && p[k] !== null && p[k] !== undefined) out[k] = String(p[k]);
  });
  return out;
}

// Most pictures a rishta profile can have.
export const MAX_PHOTOS = 3;

// The pictures a saved profile already has, ready for the form.
export const photosOf = (p) => (p?.photos || []).map((url) => ({ url }));

// Builds the data to send. photos is the form's list: saved pictures ({ url })
// that are kept, and new ones ({ file }) that were picked.
export function toFormData(values, photos, extra = {}) {
  const fd = new FormData();
  Object.entries({ ...values, ...extra }).forEach(([k, v]) => fd.append(k, v ?? ''));
  const list = Array.isArray(photos) ? photos : photos ? [{ file: photos }] : [];
  fd.append('keep_photos', JSON.stringify(list.filter((p) => p.url).map((p) => p.url)));
  list.filter((p) => p.file).slice(0, MAX_PHOTOS).forEach((p) => fd.append('photos', p.file));
  return fd;
}

// Option label; Urdu words like کنوارا / کنواری and رنڈوا / بیوہ depend on gender.
export function optLabel(t, value, gender) {
  const specific = `opt.${value}.${gender}`;
  const v = t(specific);
  return v === specific ? t(`opt.${value}`) : v;
}

// The full rishta form, shared by Members, Matchmakers and the Admin.
export default function ProfileForm({ values, onChange, photos = [], onPhotos }) {
  const { t } = useLang();
  const set = (field) => (e) => {
    const next = { ...values, [field]: e.target.value };
    // A new country or province means the old province/district may not fit any more.
    if (field === 'country') { next.state = ''; next.city = ''; }
    if (field === 'state' && values.country === 'Pakistan') next.city = '';
    // Totals are kept for older parts of the site: married + unmarried.
    const n = (v) => parseInt(v, 10) || 0;
    if (field.startsWith('sisters_')) next.sisters_count = String(n(next.sisters_married) + n(next.sisters_single));
    if (field.startsWith('brothers_')) next.brothers_count = String(n(next.brothers_married) + n(next.brothers_single));
    // A second nationality cannot be the same as the first one.
    if (field === 'nationality' && next.second_nationality === next.nationality) next.second_nationality = '';
    if (field === 'employment_type' && next.employment_type !== 'government') next.govt_scale = '';
    if (field === 'employment_type' && !['private', 'business'].includes(next.employment_type)) next.monthly_income = '';
    if (field === 'marital_status' && !hasChildrenQuestion(next.marital_status)) { next.sons_count = ''; next.daughters_count = ''; }
    onChange(next);
  };
  const isPakistan = values.country === 'Pakistan';
  // Caste: picked from the list (its group is then known), or "Other" and typed in by hand.
  const casteListed = !!casteGroupOf(values.caste);
  const [otherCaste, setOtherCaste] = useState(false);
  const casteOther = !casteListed && (otherCaste || !!values.caste);
  const pickCaste = (e) => {
    const v = e.target.value;
    if (v === '__other') { setOtherCaste(true); onChange({ ...values, caste: '', caste_group: '' }); return; }
    setOtherCaste(false);
    onChange({ ...values, caste: v, caste_group: casteGroupOf(v) });
  };

  const text = (field, label, props = {}) => (
    <div>
      <label>{t(label)}</label>
      <input value={values[field]} onChange={set(field)} {...props} />
    </div>
  );
  const select = (field, label, options, translate = true) => (
    <div>
      <label>{t(label)}</label>
      <select value={values[field]} onChange={set(field)}>
        <option value="">{t('choose')}</option>
        {options.map((o) => <option key={o} value={o}>{translate ? optLabel(t, o, values.gender) : o}</option>)}
      </select>
    </div>
  );
  const yesNo = (field, label) => (
    <div>
      <label>{t(label)}</label>
      <select value={values[field]} onChange={set(field)}>
        <option value="yes">{t('yes')}</option>
        <option value="no">{t('no')}</option>
      </select>
    </div>
  );

  return (
    <>
      <div className="form-grid">
        <div>
          <label>{t('profileFor')}</label>
          <select value={values.gender} onChange={set('gender')}>
            <option value="male">{t('groomOpt')}</option>
            <option value="female">{t('brideOpt')}</option>
          </select>
        </div>
        {text('full_name', 'fullName', { required: true })}
        {text('father_name', 'fatherName')}
        {text('mother_name', 'motherName')}
        {text('age', 'age', { type: 'number', min: 18, max: 80 })}
        <div>
          <label>{t('caste')}</label>
          <select value={casteListed ? values.caste : (casteOther ? '__other' : '')} onChange={pickCaste}>
            <option value="">{t('choose')}</option>
            {CASTE_GROUPS.map((g) => (
              <optgroup key={g} label={t(`cg.${g}`)}>
                {CASTES[g].map((c) => <option key={c} value={c}>{t(`z.${c}`)}</option>)}
              </optgroup>
            ))}
            <option value="__other">{t('casteOther')}</option>
          </select>
        </div>
        {casteOther && (
          <>
            {text('caste', 'casteOtherName')}
            <div>
              <label>{t('casteGroup')}</label>
              <select value={values.caste_group || ''} onChange={set('caste_group')}>
                <option value="">{t('choose')}</option>
                {CASTE_GROUPS.map((g) => <option key={g} value={g}>{t(`cg.${g}`)}</option>)}
              </select>
            </div>
          </>
        )}
        {select('religion', 'religion', RELIGIONS)}
        {select('marital_status', 'marital', MARITAL)}
        {hasChildrenQuestion(values.marital_status) && (
          <>
            <p className="muted small full-row">{t('childrenNote')}</p>
            {text('sons_count', 'sons', { type: 'number', min: 0 })}
            {text('daughters_count', 'daughters', { type: 'number', min: 0 })}
          </>
        )}
        <div>
          <label>{t('education')}</label>
          <select value={values.education} onChange={set('education')}>
            <option value="">{t('choose')}</option>
            {/* An older profile may have its education typed in by hand: keep showing it. */}
            {values.education && !EDUCATION.includes(values.education) && <option value={values.education}>{isKnownEducation(values.education) ? optLabel(t, values.education, values.gender) : values.education}</option>}
            {EDUCATION.map((o) => <option key={o} value={o}>{optLabel(t, o, values.gender)}</option>)}
          </select>
        </div>
        {text('education_subject', 'educationSubject', { placeholder: t('educationSubjectPh'), maxLength: 150 })}
        <div>
          <label>{t('nationality')}</label>
          <select value={values.nationality} onChange={set('nationality')}>
            <option value="">{t('choose')}</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label>{t('secondNationality')}</label>
          <select value={values.second_nationality} onChange={set('second_nationality')}>
            <option value="">{t('noSecondNationality')}</option>
            {COUNTRIES.filter((c) => c !== values.nationality).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {text('occupation', 'occupation')}
        <div>
          <label>{t('employmentType')}</label>
          <select value={values.employment_type} onChange={set('employment_type')}>
            <option value="">{t('choose')}</option>
            <option value="government">{t('empGovt')}</option>
            <option value="private">{t('empPrivate')}</option>
            <option value="business">{t('empBusiness')}</option>
          </select>
        </div>
        {values.employment_type === 'government' && (
          <div>
            <label>{t('govtScale')}</label>
            <select value={values.govt_scale} onChange={set('govt_scale')}>
              <option value="">{t('choose')}</option>
              {Array.from({ length: 22 }, (_, i) => `BPS-${i + 1}`).map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        )}
        {['private', 'business'].includes(values.employment_type) && text('monthly_income', 'monthlyIncome', { placeholder: t('incomePh'), dir: 'ltr' })}
        {text('height', 'height')}
        {select('country', 'country', COUNTRIES, false)}
        {isPakistan ? select('state', 'state', Object.keys(PK_PROVINCES), false) : text('state', 'state')}
        {text('city', 'district', isPakistan ? { list: 'pk-districts' } : {})}
        {isPakistan && (
          <datalist id="pk-districts">
            {(PK_PROVINCES[values.state] || Object.values(PK_PROVINCES).flat()).map((d) => <option key={d} value={d} />)}
          </datalist>
        )}
        {text('tehsil', 'tehsil')}
        {text('town', 'town')}
        {text('village', 'villageHint')}
        {text('address', 'address')}
        {text('phone', 'phone', { dir: 'ltr', type: 'tel', inputMode: 'tel' })}
        <p className="muted small full-row">{t('siblingsNote')}</p>
        {text('sisters_married', 'sistersMarried', { type: 'number', min: 0 })}
        {text('sisters_single', 'sistersSingle', { type: 'number', min: 0 })}
        {text('brothers_married', 'brothersMarried', { type: 'number', min: 0 })}
        {text('brothers_single', 'brothersSingle', { type: 'number', min: 0 })}
        {yesNo('father_alive', 'fatherAlive')}
        {yesNo('mother_alive', 'motherAlive')}
        <div>
          <label>{t('familySystem')}</label>
          <select value={values.family_system} onChange={set('family_system')}>
            <option value="">{t('choose')}</option>
            <option value="joint">{t('familyJoint')}</option>
            <option value="separate">{t('familySeparate')}</option>
          </select>
        </div>
        <div>
          <label>{t('ownHouse')}</label>
          <select value={values.own_house} onChange={set('own_house')}>
            <option value="">{t('choose')}</option>
            <option value="yes">{t('yes')}</option>
            <option value="no">{t('no')}</option>
          </select>
        </div>
        {yesNo('disability', 'disability')}
        <div className="full-row">
          <label>{t('photosLabel')}</label>
          <p className="muted small">{t('photosNote')}</p>
          <div className="photo-picker">
            {photos.map((p, i) => (
              <div key={p.url || p.preview} className="photo-slot">
                <img src={p.url || p.preview} alt="" />
                {i === 0 && <span className="photo-main">{t('mainPhoto')}</span>}
                <button type="button" className="photo-remove" aria-label={t('removePhoto')}
                  onClick={() => onPhotos(photos.filter((_, j) => j !== i))}>×</button>
              </div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <label className="photo-add">
                <span>+</span>
                <small>{t('addPhoto')}</small>
                <input type="file" accept=".jpg,.jpeg,.png,.webp" multiple hidden
                  onChange={(e) => {
                    const room = MAX_PHOTOS - photos.length;
                    const picked = [...e.target.files].slice(0, room)
                      .map((file) => ({ file, preview: URL.createObjectURL(file) }));
                    e.target.value = '';
                    onPhotos([...photos, ...picked]);
                  }} />
              </label>
            )}
          </div>
        </div>
        <div>
          <label>{t('showPhotoQ')}</label>
          <select value={values.show_photo} onChange={set('show_photo')}>
            <option value="no">{t('showPhotoNo')}</option>
            <option value="yes">{t('showPhotoYes')}</option>
          </select>
        </div>
      </div>
      <label>{t('about')}</label>
      <textarea rows={3} value={values.about} onChange={set('about')} />
      <PartnerPref values={values} onChange={onChange} />
    </>
  );
}

// Height "5-4" -> 5' 4"
export const heightLabel = (t, h) => {
  const [f, i] = String(h).split('-');
  return t('heightFmt').replace('{f}', f).replace('{i}', i);
};

// A group of tick boxes: "any" or one or more of the choices, saved as "a,b".
function TickGroup({ label, value, options, optLabel, onPick }) {
  const { t } = useLang();
  const picked = value && value !== 'any' ? value.split(',') : [];
  const toggle = (o) => {
    const next = picked.includes(o) ? picked.filter((x) => x !== o) : [...picked, o];
    onPick(next.length === options.length ? 'any' : next.join(','));
  };
  return (
    <div className="tick-group">
      <label>{label}</label>
      <div className="ticks">
        <label className="tick"><input type="checkbox" checked={value === 'any'} onChange={() => onPick(value === 'any' ? '' : 'any')} /> {t('prefAny')}</label>
        {options.map((o) => (
          <label key={o} className="tick"><input type="checkbox" checked={picked.includes(o)} onChange={() => toggle(o)} /> {optLabel(o)}</label>
        ))}
      </div>
    </div>
  );
}

// "Kaisa rishta chahiye": clear choices instead of a free text box, so the
// family says exactly what they want. Filling them is optional; "Any" means no condition.
function PartnerPref({ values, onChange }) {
  const { t } = useLang();
  const set = (field) => (e) => onChange({ ...values, [field]: e.target.value });
  const pick = (field) => (v) => onChange({ ...values, [field]: v });
  const n = (v) => parseInt(v, 10);
  const ageMaxOptions = PREF_AGES.filter((a) => !values.pref_age_min || values.pref_age_min === 'any' || n(a) >= n(values.pref_age_min));
  const hIndex = (h) => HEIGHTS.indexOf(h);
  const heightMaxOptions = HEIGHTS.filter((h) => !values.pref_height_min || values.pref_height_min === 'any' || hIndex(h) >= hIndex(values.pref_height_min));
  const sel = (field, label, options, labelOf) => (
    <div>
      <label>{t(label)}</label>
      <select value={values[field]} onChange={set(field)}>
        <option value="">{t('choose')}</option>
        <option value="any">{t('prefAny')}</option>
        {options.map((o) => <option key={o} value={o}>{labelOf ? labelOf(o) : o}</option>)}
      </select>
    </div>
  );
  return (
    <>
      <h3 className="form-section">{t('partnerPref')}</h3>
      <p className="muted small">{t('prefNote')}</p>
      <div className="form-grid">
        {sel('pref_age_min', 'prefAgeMin', PREF_AGES)}
        {sel('pref_age_max', 'prefAgeMax', ageMaxOptions)}
        {sel('pref_education', 'prefEducation', PREF_EDUCATION.filter((e) => e !== 'any'), (o) => optLabel(t, o))}
        {sel('pref_height_min', 'prefHeightMin', HEIGHTS, (h) => heightLabel(t, h))}
        {sel('pref_height_max', 'prefHeightMax', heightMaxOptions, (h) => heightLabel(t, h))}
        <div>
          <label>{t('prefCaste')}</label>
          <select value={values.pref_caste} onChange={set('pref_caste')}>
            <option value="">{t('choose')}</option>
            <option value="any">{t('prefAny')}</option>
            <option value="same">{t('prefSameCaste')}</option>
            {CASTE_GROUPS.map((g) => <option key={g} value={`group:${g}`}>{t('prefAnyOf').replace('{g}', t(`cg.${g}`))}</option>)}
            {CASTE_GROUPS.map((g) => (
              <optgroup key={g} label={t(`cg.${g}`)}>
                {CASTES[g].map((c) => <option key={c} value={c}>{t(`z.${c}`)}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        {sel('pref_country', 'prefCountry', COUNTRIES)}
        <div>
          <label>{t('prefCity')}</label>
          <input value={values.pref_city} onChange={set('pref_city')} placeholder={t('prefCityPh')} />
        </div>
        <div className="full-row">
          <TickGroup label={t('prefComplexion')} value={values.pref_complexion} options={COMPLEXIONS}
            optLabel={(o) => t(`cx.${o}`)} onPick={pick('pref_complexion')} />
        </div>
        <div className="full-row">
          <TickGroup label={t('prefEmployment')} value={values.pref_employment} options={EMPLOYMENTS}
            optLabel={(o) => t({ government: 'empGovt', private: 'empPrivate', business: 'empBusiness' }[o])} onPick={pick('pref_employment')} />
        </div>
      </div>
    </>
  );
}
