import Arrow from './Arrow.jsx';
import { Link, useLocation } from 'react-router-dom';
import { contactEmail, profiles } from '../site.js';

export default function SiteFooter() {
  const { pathname } = useLocation();

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">Sai Samay</p>
          <p className="copyright">© {new Date().getFullYear()} Sai Samay</p>
        </div>
        <ul className="footer-links" aria-label="Contact and profiles">
          <li>{pathname === '/contact'
            ? <a href={`mailto:${contactEmail}`}>Email</a>
            : <Link to="/contact">Get in touch</Link>}</li>
          {profiles.map(({ label, url }) => (
            <li key={label}><a href={url}>{label} <Arrow diagonal /></a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
