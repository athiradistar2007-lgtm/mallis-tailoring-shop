import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  return (
    <Reveal delay={(index % 3) * 0.1} className="h-100">
      <Link to="/services" className="service-card">
        <span className="service-icon"><Icon /></span>
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        <span className="service-more">Learn more →</span>
      </Link>
    </Reveal>
  );
}
