import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

// Gives every page its own title, description and address for Google,
// and tells Google not to list private pages (logins and panels).
const SITE = 'https://bandhanmc.com';
const BRAND = { ur: 'بندھن میرج کنسلٹنٹ چکوال (BMC)', en: 'Bandhan Marriage Consultant (BMC) Chakwal' };

const PAGES = {
  '/': {
    ur: ['Bandhan Marriage Consultant (BMC) | بندھن میرج کنسلٹنٹ - رشتے، Chakwal, Pakistan', 'بندھن میرج کنسلٹنٹ چکوال: قابلِ اعتماد میچ میکرز کے ذریعے مناسب رشتوں کی تلاش۔ پرائیویسی کا مکمل خیال۔ بندھن بینک سے کوئی تعلق نہیں۔'],
    en: ['Bandhan Marriage Consultant (BMC) - Rishta in Chakwal, Pakistan', 'Bandhan Marriage Consultant, Chakwal: find a suitable rishta through trusted matchmakers, with full privacy. Not related to Bandhan Bank.'],
  },
  '/search': {
    ur: ['رشتے تلاش کریں', 'بندھن پر موجود رشتے عمر، تعلیم، ذات اور علاقے کے حساب سے تلاش کریں۔'],
    en: ['Search Rishtas', 'Search rishtas on Bandhan by age, education, caste and area.'],
  },
  '/about': {
    ur: ['ہمارے بارے میں', 'بندھن میرج کنسلٹنٹ چکوال کے بارے میں جانیں: ہمارا کام، ہمارے میچ میکرز اور ہمارا طریقہ۔'],
    en: ['About Us', 'About Bandhan Marriage Consultant, Chakwal: what we do, our matchmakers and how we work.'],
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
    ur: ['رشتہ رجسٹر کریں', 'بندھن پر اپنا رشتہ رجسٹر کریں۔'],
    en: ['Register a Rishta', 'Register your rishta on Bandhan.'],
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
