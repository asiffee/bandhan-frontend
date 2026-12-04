import { useLang } from '../i18n.jsx';

// Office location shown on Google Maps. To show the exact spot, replace this
// text with the place name or the "lat,lng" numbers copied from Google Maps.
const MAP_PLACE = '5 Chowk, Chakwal, Punjab, Pakistan';

export default function Contact() {
  const { t } = useLang();
  const q = encodeURIComponent(MAP_PLACE);
  return (
    <div className="page">
      <h1>{t('contactTitle')}</h1>
      <div className="contact-card">
        <p><strong>{t('consultant')}:</strong> {t('consultantName')}</p>
        <p><strong>{t('phone')}:</strong> {t('phoneValue')}</p>
        <p><strong>{t('address')}:</strong> {t('addressValue')}</p>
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
