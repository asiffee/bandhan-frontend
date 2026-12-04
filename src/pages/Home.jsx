import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useLang } from '../i18n.jsx';
import { useAuth } from '../AuthContext.jsx';

export default function Home() {
  const { t } = useLang();
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
