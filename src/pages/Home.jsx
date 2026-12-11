import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { AGE_BANDS } from '../options.js';
import { useLang } from '../i18n.jsx';
import { useAuth } from '../AuthContext.jsx';

export default function Home() {
  const { t } = useLang();
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [qs, setQs] = useState({ gender: 'female', age: '', district: '' });
  const setQ = (f) => (e) => setQs({ ...qs, [f]: e.target.value });
  function quickSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams(Object.entries(qs).filter(([, v]) => v !== ''));
    navigate(`/search?${params}`);
  }

  useEffect(() => {
    api
      .getPosts()
      .then(setPosts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <section className="hero">
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroText')}</p>
        <form className="hero-search" onSubmit={quickSearch}>
          <select value={qs.gender} onChange={setQ('gender')} aria-label={t('lookingFor')}>
            <option value="female">{t('bride')}</option>
            <option value="male">{t('groom')}</option>
          </select>
          <select value={qs.age} onChange={setQ('age')} aria-label={t('ageGroup')}>
            <option value="">{t('ageGroup')}: {t('anyOpt')}</option>
            {AGE_BANDS.map((b) => <option key={b} value={b}>{b.replace('-', ' – ')} {t('years')}</option>)}
          </select>
          <input placeholder={t('district')} value={qs.district} onChange={setQ('district')} />
          <button className="btn-primary" type="submit">{t('quickSearch')}</button>
        </form>
        {!user && (
          <div className="hero-actions">
            <Link className="btn-primary" to="/register">{t('heroRegister')}</Link>
            <Link className="btn-ghost" to="/login">{t('heroLogin')}</Link>
          </div>
        )}
      </section>

      <section>
        <h2 className="section-title">{t('latest')}</h2>
        {loading && <p>{t('loading')}</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && posts.length === 0 && <p>{t('noPosts')}</p>}
        <div className="post-grid">
          {posts.map((p) => (
            <article key={p.id} className="post-card">
              {p.image_url && <img src={p.image_url} alt={p.title} />}
              <div className="post-body">
                <h3>{p.title}</h3>
                <p>{p.content}</p>
                <p className="post-cta"><Link to="/register">{t('postCta')}</Link></p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AreaInfo />
      <Subscribe />
    </div>
  );
}

// Text for Google and AI search: the areas Bandhan serves, overseas Pakistanis,
// and common questions. The same questions are in index.html for Google (FAQPage).
const AREA = {
  ur: {
    areaTitle: 'ضلع چکوال کے رشتے: چکوال، کلر کہار اور چوآ سیدن شاہ',
    areaText: 'بندھن میرج کنسلٹنٹ 2016 سے ضلع چکوال میں رشتے کروا رہا ہے۔ ہمارے 90 میچ میکرز ضلع کی تینوں تحصیلوں چکوال، کلر کہار اور چوآ سیدن شاہ کے شہروں اور گاؤں میں کام کرتے ہیں، جہاں تقریباً گیارہ لاکھ تیس ہزار لوگ رہتے ہیں۔ یہاں آپ اپنے علاقے، ذات، تعلیم اور عمر کے مطابق مناسب رشتہ تلاش کر سکتے ہیں۔',
    overseasTitle: 'بیرونِ ملک پاکستانیوں کے رشتے',
    overseasText: 'برطانیہ، امریکہ، کینیڈا، آسٹریلیا اور عرب ممالک میں رہنے والے چکوال کے خاندان بھی بندھن پر اپنا رشتہ رجسٹر کر سکتے ہیں اور گھر بیٹھے پاکستان میں رشتہ تلاش کر سکتے ہیں۔',
    faqTitle: 'اکثر پوچھے جانے والے سوال',
    faq: [
      ['چکوال میں رشتہ کیسے تلاش کریں؟', 'بندھن کی ویب سائٹ پر "رشتے تلاش کریں" میں عمر، تعلیم، ذات اور علاقہ چن کر رشتے دیکھیں، یا ہمارے واٹس ایپ نمبر \u20660331 1060946\u2069 یا \u20660316 5575450\u2069 پر رابطہ کریں۔'],
      ['اپنا رشتہ کیسے رجسٹر کریں؟', 'ویب سائٹ پر "رشتہ رجسٹر کریں" کا فارم بھریں، یا کسی میچ میکر کے ذریعے رجسٹر کروائیں۔ ہر رشتہ جانچ کر منظور کیا جاتا ہے۔'],
      ['کیا میری معلومات محفوظ رہیں گی؟', 'جی ہاں۔ فون نمبر، پتہ، والدین کے نام اور گاؤں کا نام دوسرے ممبرز کو نہیں دکھایا جاتا، اور دوسرے ممبرز کو تصویر صرف دھندلی نظر آتی ہے۔'],
      ['کیا بیرونِ ملک رہنے والے رشتہ رجسٹر کر سکتے ہیں؟', 'جی ہاں، دنیا میں کہیں بھی رہنے والے پاکستانی بندھن پر رشتہ رجسٹر اور تلاش کر سکتے ہیں۔'],
    ],
  },
  en: {
    areaTitle: 'Rishtas in Chakwal District: Chakwal, Kallar Kahar and Choa Saidan Shah',
    areaText: 'Bandhan Marriage Consultant has been arranging rishtas in Chakwal district since 2016. Our 90 matchmakers work in the towns and villages of all three tehsils, Chakwal, Kallar Kahar and Choa Saidan Shah, home to about 1.13 million people. Search for a suitable match by area, caste, education and age.',
    overseasTitle: 'Rishtas for Overseas Pakistanis',
    overseasText: 'Families from Chakwal living in the UK, USA, Canada, Australia and the Arab countries can also register on Bandhan and look for a rishta in Pakistan from home.',
    faqTitle: 'Frequently Asked Questions',
    faq: [
      ['How do I find a rishta in Chakwal?', 'Use "Search Rishtas" on the Bandhan website and choose age, education, caste and area, or contact us on WhatsApp at 0331 1060946 or 0316 5575450.'],
      ['How do I register a rishta?', 'Fill in the "Register a Rishta" form on the website, or register through one of our matchmakers. Every rishta is checked before it is approved.'],
      ['Is my information kept private?', 'Yes. Phone numbers, addresses, parents\' names and village names are not shown to other members, and other members see photos only blurred.'],
      ['Can overseas Pakistanis register?', 'Yes, Pakistanis living anywhere in the world can register and search for a rishta on Bandhan.'],
    ],
  },
};

function AreaInfo() {
  const { lang } = useLang();
  const c = AREA[lang] || AREA.en;
  return (
    <section className="area-info policy-page">
      <h2>{c.areaTitle}</h2>
      <p>{c.areaText}</p>
      <h2>{c.overseasTitle}</h2>
      <p>{c.overseasText}</p>
      <h2>{c.faqTitle}</h2>
      {c.faq.map(([q, a]) => (
        <div key={q} className="faq-item">
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </section>
  );
}

// For people who are not looking for a rishta themselves but want news about
// the website, so they can tell others. Only a name and a mobile number.
function Subscribe() {
  const { t, tErr } = useLang();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await api.subscribe(name, phone);
      setDone(true);
    } catch (err) {
      setError(tErr(err.message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="subscribe-box">
      <h2 className="section-title">{t('subTitle')}</h2>
      <p>{t('subText')}</p>
      {done ? (
        <p className="success">{t('subDone')}</p>
      ) : (
        <form className="subscribe-form" onSubmit={submit}>
          <input placeholder={t('subName')} value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
          <input placeholder={t('subPhone')} value={phone} onChange={(e) => setPhone(e.target.value)} required type="tel" dir="ltr" inputMode="tel" maxLength={20} />
          <button className="btn-primary" type="submit" disabled={busy}>{t('subBtn')}</button>
        </form>
      )}
      {error && <p className="error">{error}</p>}
    </section>
  );
}
