import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

// Bandhan's own contact and social accounts. Leave an address empty ('') to hide it.
export const SOCIAL = {
  whatsapp: ['03311060946', '03165575450'],
  facebook: 'https://www.facebook.com/profile.php?id=61594722987043',
  instagram: '',
  tiktok: 'https://www.tiktok.com/@hum_pakistani',
};
const waLink = (n) => `https://wa.me/92${n.replace(/^0/, '')}`;
const waShow = (n) => `${n.slice(0, 4)} ${n.slice(4)}`;

export default function Footer() {
  const { t, lang } = useLang();
  const social = [
    ['Facebook', SOCIAL.facebook],
    ['Instagram', SOCIAL.instagram],
    ['TikTok', SOCIAL.tiktok],
  ].filter(([, url]) => url);
  return (
    <footer className="site-footer">
      <div className="footer-social">
        {SOCIAL.whatsapp.map((n) => (
          <a key={n} className="wa-link" href={waLink(n)} target="_blank" rel="noopener noreferrer"
            aria-label={`WhatsApp ${waShow(n)}`}>
            {lang === 'ur' ? 'واٹس ایپ' : 'WhatsApp'} <span dir="ltr">{waShow(n)}</span>
          </a>
        ))}
        {social.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer me">{name}</a>
        ))}
      </div>
      <div>
        <Link to="/about">{t('aboutUs')}</Link>
        <span aria-hidden="true"> · </span>
        <Link to="/contact">{t('contact')}</Link>
        <span aria-hidden="true"> · </span>
        <Link to="/privacy">{t('privacy')}</Link>
        <span aria-hidden="true"> · </span>
        <span>© <span dir="ltr">{new Date().getFullYear()}</span> {t('brand1')} {t('brand2')}</span>
      </div>
    </footer>
  );
}
