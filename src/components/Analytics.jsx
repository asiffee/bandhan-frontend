import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Google Analytics: daily visitors, their city and country, and where they came from
// (Facebook, Google ...). Turned on by VITE_GA_ID (e.g. G-ABC123XYZ) in .env.production.
// Login and panel pages are not counted, so the Admin's and matchmakers' own work
// does not mix with real visitors.
const GA_ID = import.meta.env.VITE_GA_ID;
const NOT_COUNTED = ['/login', '/member', '/matchmaker', '/admin'];

let loaded = false;
function load() {
  if (loaded || !GA_ID) return;
  loaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Pages are counted by hand below, once per page change.
  window.gtag('config', GA_ID, { send_page_view: false });
}

export default function Analytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!GA_ID || NOT_COUNTED.includes(pathname)) return;
    load();
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_location: `${window.location.origin}${pathname}`,
      page_title: document.title,
    });
  }, [pathname]);
  return null;
}
