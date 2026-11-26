import { FaWhatsapp } from 'react-icons/fa';
import { waLink } from '../data/site';

export default function WhatsAppButton({ floating = false, label = 'WhatsApp Us', message, className = 'btn-gold' }) {
  if (floating) {
    return (
      <a href={waLink(message)} className="wa-float" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <FaWhatsapp />
      </a>
    );
  }
  return (
    <a href={waLink(message)} className={`btn-luxe ${className}`} target="_blank" rel="noreferrer">
      <FaWhatsapp /> {label}
    </a>
  );
}
