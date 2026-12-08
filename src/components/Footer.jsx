import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <Link to="/about">{t('aboutUs')}</Link>
      <span aria-hidden="true">·</span>
      <Link to="/contact">{t('contact')}</Link>
      <span aria-hidden="true">·</span>
      <Link to="/privacy">{t('privacy')}</Link>
      <span aria-hidden="true">·</span>
      <span>© <span dir="ltr">{new Date().getFullYear()}</span> {t('brand1')} {t('brand2')}</span>
    </footer>
  );
}
