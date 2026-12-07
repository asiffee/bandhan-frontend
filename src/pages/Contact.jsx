import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';

// Office location shown on Google Maps. To show the exact spot, replace this
// text with the place name or the "lat,lng" numbers copied from Google Maps.
const MAP_PLACE = '15 Chowk, Chakwal, Punjab, Pakistan';

export default function Contact() {
  const { t, lang } = useLang();
  // Details saved by the Admin in the Admin Panel ("Contact Page" tab).
  const [info, setInfo] = useState(null);
  useEffect(() => {
    api.getContact().then(setInfo).catch(() => setInfo({}));
  }, []);

  // In Urdu the Urdu name and address are shown; in English the English ones.
  const ur = lang === 'ur';
  const name = (ur ? info?.name_ur : info?.name) || t('consultantName');
  const phone = info?.phone || t('phoneValue');
  const address = (ur ? info?.address_ur : info?.address) || t('addressValue');
  const q = encodeURIComponent(MAP_PLACE);
  return (
    <div className="page">
      <h1>{t('contactTitle')}</h1>
      <div className="contact-card">
        {info?.photo && <img className="contact-photo" src={info.photo} alt={name} />}
        <p><strong>{t('consultant')}:</strong> {name}</p>
        <p><strong>{t('phone')}:</strong> <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} dir="ltr" className="ltr-number">{phone}</a></p>
        <p><strong>{t('address')}:</strong> {address}</p>
      </div>
      <h2 className="section-title">{t('mapTitle')}</h2>
      <div className="map-box">
        <iframe
          title={t('mapTitle')}
          src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <p><a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer">{t('openMap')}</a></p>
    </div>
  );
}
