import { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { SHOP, MAPS_URL, MAPS_EMBED } from '../data/site';

const empty = { name: '', phone: '', message: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/\s|-/g, ''))) e.phone = 'Enter a valid 10-digit mobile number.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const onChange = (e) => { setValues({ ...values, [e.target.name]: e.target.value }); setDone(false); };
  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) { setDone(true); setValues(empty); }
  };

  return (
    <>
      <section className="page-hero page-hero-plain">
        <div className="container">
          <span className="eyebrow">Contact Us</span>
          <h1>Visit, call or message us</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <SectionTitle align="start" eyebrow="Find Us" title={SHOP.name} />
              <Reveal>
                <ul className="contact-list">
                  <li><FaMapMarkerAlt className="gold" /> <span>{SHOP.address}</span></li>
                  <li><FaPhoneAlt className="gold" /> <a href={`tel:+${SHOP.whatsapp}`}>{SHOP.phone}</a></li>
                  <li><FaClock className="gold" /> <div>{SHOP.hours.map((h) => <div key={h.day}><strong>{h.day}:</strong> {h.time}</div>)}</div></li>
                </ul>
                <div className="d-flex flex-wrap gap-3">
                  <WhatsAppButton label="WhatsApp Us" />
                  <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn-luxe btn-dark-luxe">Open in Google Maps</a>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-7">
              <Reveal>
                <form className="contact-form" onSubmit={onSubmit} noValidate>
                  <h3>Send an enquiry</h3>
                  <p className="note">This form is frontend-only and does not submit to a server. To reach us, please use WhatsApp or call.</p>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input id="name" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`} value={values.name} onChange={onChange} />
                    <div className="invalid-feedback">{errors.name}</div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label">Mobile Number</label>
                    <input id="phone" name="phone" inputMode="numeric" className={`form-control ${errors.phone ? 'is-invalid' : ''}`} value={values.phone} onChange={onChange} />
                    <div className="invalid-feedback">{errors.phone}</div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea id="message" name="message" rows="4" className={`form-control ${errors.message ? 'is-invalid' : ''}`} value={values.message} onChange={onChange} />
                    <div className="invalid-feedback">{errors.message}</div>
                  </div>
                  <button type="submit" className="btn-luxe btn-gold">Validate Enquiry</button>
                  {done && <div className="alert alert-success mt-3" role="status">Form is valid. Since this is a frontend-only demo, nothing was sent. Please message us on WhatsApp.</div>}
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream-deep pt-5">
        <div className="container">
          <SectionTitle eyebrow="Location" title="Find us in Karaikudi" />
          <Reveal>
            <div className="map-wrap">
              <iframe title="Malli's Tailoring Shop location" src={MAPS_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
