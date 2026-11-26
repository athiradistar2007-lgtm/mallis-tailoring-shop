import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { SHOP, NAV_LINKS, SOCIALS, MAPS_URL } from '../data/site';
import { services } from '../data/services';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <h3 className="footer-brand">{SHOP.name}</h3>
            <p>Custom stitching, alterations and menswear for boys and men in Karaikudi.</p>
            {SOCIALS.length > 0 && (
              <div className="d-flex gap-3">
                {SOCIALS.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
              </div>
            )}
          </div>
          <div className="col-6 col-lg-2">
            <h4>Quick Links</h4>
            <ul>{NAV_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </div>
          <div className="col-6 col-lg-3">
            <h4>Services</h4>
            <ul>{services.map((s) => <li key={s.id}><Link to="/services">{s.title}</Link></li>)}</ul>
          </div>
          <div className="col-lg-3">
            <h4>Visit Us</h4>
            <p><FaMapMarkerAlt className="gold" /> <a href={MAPS_URL} target="_blank" rel="noreferrer">{SHOP.address}</a></p>
            <p><FaPhoneAlt className="gold" /> <a href={`tel:+${SHOP.whatsapp}`}>{SHOP.phone}</a></p>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} {SHOP.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}
