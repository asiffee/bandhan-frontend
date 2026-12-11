import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

// Gives every page its own title, description and address for Google,
// and tells Google not to list private pages (logins and panels).
const SITE = 'https://bandhanmc.com';
const BRAND = { ur: 'بندھن میرج کنسلٹنٹ چکوال (BMC)', en: 'Bandhan Marriage Consultant (BMC) Chakwal' };

const PAGES = {
  '/': {
    ur: ['چکوال میں رشتہ | بندھن میرج کنسلٹنٹ (BMC) - Marriage Bureau Chakwal', 'چکوال، کلر کہار اور چوآ سیدن شاہ میں رشتہ تلاش کریں۔ 2016 سے بندھن میرج کنسلٹنٹ کے 90 میچ میکرز۔ بیرونِ ملک پاکستانیوں کے رشتے بھی۔ مکمل رازداری۔'],
    en: ['Rishta in Chakwal | Bandhan Marriage Consultant (BMC) - Marriage Bureau', 'Find a rishta in Chakwal, Kallar Kahar and Choa Saidan Shah. 90 trusted matchmakers since 2016, rishtas for overseas Pakistanis too, full privacy. Not related to Bandhan Bank.'],
  },
  '/search': {
    ur: ['چکوال کے رشتے تلاش کریں', 'چکوال، کلر کہار اور چوآ سیدن شاہ کے رشتے عمر، تعلیم، ذات اور علاقے کے حساب سے تلاش کریں۔'],
    en: ['Search Rishtas in Chakwal', 'Search rishtas from Chakwal, Kallar Kahar and Choa Saidan Shah by age, education, caste and area.'],
  },
  '/about': {
    ur: ['ہمارے بارے میں', 'بندھن میرج کنسلٹنٹ چکوال 2016 سے: ضلع چکوال کی تینوں تحصیلوں میں 90 میچ میکرز، ہمارا کام اور ہمارا طریقہ۔'],
    en: ['About Us', 'Bandhan Marriage Consultant, Chakwal, since 2016: 90 matchmakers across Chakwal, Kallar Kahar and Choa Saidan Shah, and how we work.'],
  },
  '/contact': {
    ur: ['رابطہ کریں', 'رشتے کے لیے بندھن میرج کنسلٹنٹ چکوال سے رابطہ کریں۔'],
    en: ['Contact Us', 'Contact Bandhan Marriage Consultant, Chakwal, about a rishta.'],
  },
  '/privacy': {
    ur: ['پرائیویسی پالیسی', 'بندھن آپ کی معلومات کیسے محفوظ رکھتا ہے اور کون کیا دیکھ سکتا ہے۔'],
    en: ['Privacy Policy', 'How Bandhan keeps your information safe and who can see what.'],
  },
  '/register': {
    ur: ['رشتہ رجسٹر کریں', 'چکوال یا بیرونِ ملک سے بندھن پر اپنا رشتہ رجسٹر کریں۔ آپ کی ذاتی معلومات محفوظ رہتی ہیں۔'],
    en: ['Register a Rishta', 'Register your rishta on Bandhan from Chakwal or abroad. Your personal details stay private.'],
  },
  '/matchmaker-register': {
    ur: ['میچ میکر رجسٹریشن', 'بندھن کے ساتھ میچ میکر کے طور پر کام کرنے کے لیے رجسٹر کریں۔'],
    en: ['Matchmaker Registration', 'Register to work with Bandhan as a matchmaker.'],
  },
};
// Pages that should never appear in Google.
const PRIVATE = ['/login', '/member', '/matchmaker', '/admin'];

function setMeta(selector, attr, name, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(attr === 'link' ? 'link' : 'meta');
    if (attr === 'link') el.rel = name; else el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr === 'link' ? 'href' : 'content', content);
}

export default function Seo() {
  const { pathname } = useLocation();
  const { lang } = useLang();
  useEffect(() => {
    const page = PAGES[pathname];
    const l = lang === 'en' ? 'en' : 'ur';
    const [title, desc] = page ? page[l] : [null, null];
    document.title = pathname === '/' && title ? title : `${title || ''}${title ? ' | ' : ''}${BRAND[l]}`;
    if (desc) {
      setMeta('meta[name="description"]', 'name', 'description', desc);
      setMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    }
    setMeta('meta[property="og:title"]', 'property', 'og:title', document.title);
    const url = `${SITE}${pathname === '/' ? '/' : pathname}`;
    setMeta('link[rel="canonical"]', 'link', 'canonical', url);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[name="robots"]', 'name', 'robots', PRIVATE.includes(pathname) ? 'noindex, nofollow' : 'index, follow');
  }, [pathname, lang]);
  return null;
}
