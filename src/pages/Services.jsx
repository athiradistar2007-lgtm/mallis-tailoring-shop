import SectionTitle from '../components/SectionTitle.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { FaCheck } from 'react-icons/fa';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <section className="page-hero page-hero-plain">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Tailoring services for boys and men</h1>
          <p>Six core services, each done with careful measurement and finishing.</p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section service-row ${i % 2 ? 'bg-cream-deep' : ''}`}>
          <div className="container">
            <div className={`row align-items-center g-5 ${i % 2 ? 'flex-lg-row-reverse' : ''}`}>
              <div className="col-lg-6">
                <Reveal x={i % 2 ? 30 : -30} y={0}>
                  <div className="service-photo"><SmartImage src={s.image} alt={s.title} fallbackIndex={i} /></div>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <SectionTitle align="start" eyebrow={`Service 0${i + 1}`} title={s.title} />
                <Reveal delay={0.1}>
                  <p>{s.description}</p>
                  <ul className="benefits">
                    {s.benefits.map((b) => <li key={b}><FaCheck className="gold" /> {b}</li>)}
                  </ul>
                  <WhatsAppButton label="Enquire Now" message={`Hello, I would like to enquire about ${s.title}.`} />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
