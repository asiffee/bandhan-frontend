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
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
