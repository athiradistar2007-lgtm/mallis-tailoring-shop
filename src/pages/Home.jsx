import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaMapMarkerAlt, FaPhoneAlt, FaStar } from 'react-icons/fa';
import Hero from '../components/Hero.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { services } from '../data/services';
import { products } from '../data/products';
import { gallery } from '../data/gallery';
import { testimonials } from '../data/testimonials';
import { SECTION_IMAGES } from '../data/images';
import { SHOP, MAPS_URL } from '../data/site';

const featured = ['classic-white-formal-shirt', 'navy-slim-formal-pant', 'classic-blue-jeans', 'festive-kurta-set', 'tan-bifold-wallet', 'analog-wrist-watch']
  .map((id) => products.find((p) => p.id === id)).filter(Boolean);

const why = [
  ['Quality Stitching', 'Strong seams and tidy finishing on every garment.'],
  ['Perfect Fitting', 'Trial and adjustment so the fit feels right.'],
  ['Personal Measurements', 'Your measurements are taken and recorded carefully.'],
  ['Professional Service', 'Clear communication and respect for your time.'],
  ['Attention to Detail', 'Collars, cuffs, buttons and hems get proper care.'],
];
const process = [
  ['01', 'Consultation', 'Tell us what you need, the occasion and your style.'],
  ['02', 'Measurement', 'We take precise measurements and note your preferences.'],
  ['03', 'Fabric & Design', 'Select fabric, fit, collar, pocket and other details.'],
  ['04', 'Stitching', 'Your garment is cut and stitched with care.'],
  ['05', 'Final Fitting', 'A last check and any adjustments before delivery.'],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section intro">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <Reveal className="intro-images">
                <SmartImage src={SECTION_IMAGES.intro} alt="Shirts on a rail in a tailoring shop" className="intro-main" fallbackIndex={1} />
                <SmartImage src={SECTION_IMAGES.introSmall} alt="Neatly arranged men's clothing" className="intro-small" fallbackIndex={2} />
              </Reveal>
            </div>
            <div className="col-lg-6">
              <SectionTitle align="start" eyebrow="About the Shop" title="Menswear and tailoring, done with care" />
              <Reveal delay={0.1}>
                <p>Malli&apos;s Tailoring Shop in Karaikudi specialises in men&apos;s and boys&apos; tailoring. We stitch shirts, pants and formal wear to your measurements, alter clothes that need a better fit, and offer a selection of men&apos;s clothing and accessories.</p>
                <p>Our focus is simple: clothes that fit well, look sharp and last.</p>
                <Link to="/about" className="btn-luxe btn-dark-luxe mt-2">Learn More</Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream-deep">
        <div className="container">
          <SectionTitle eyebrow="What We Do" title="Our Services" subtitle="From a single shirt to a full formal set, we stitch what you need." />
          <div className="row g-4">
            {services.map((s, i) => <div key={s.id} className="col-md-6 col-lg-4"><ServiceCard service={s} index={i} /></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Shop" title="Featured Collection" subtitle="A few favourites from our menswear range. Prices are sample prices." />
          <div className="row g-4">
            {featured.map((p, i) => <div key={p.id} className="col-6 col-lg-4"><ProductCard product={p} index={i} /></div>)}
          </div>
          <div className="text-center mt-5"><Link to="/shop" className="btn-luxe btn-dark-luxe">View Full Shop</Link></div>
        </div>
      </section>

      <section className="section bg-forest text-cream">
        <div className="container">
          <SectionTitle light eyebrow="Our Promise" title="Why Choose Us" />
          <div className="row g-4 justify-content-center">
            {why.map(([t, d], i) => (
              <div key={t} className="col-sm-6 col-lg-4">
                <Reveal delay={i * 0.08}>
                  <div className="why-item">
                    <FaCheckCircle className="gold" />
                    <div><h3>{t}</h3><p>{d}</p></div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="How It Works" title="Our Tailoring Process" subtitle="Five simple steps from idea to a finished garment." />
          <div className="process">
            {process.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.1} className="process-step">
                <span className="process-num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream-deep">
        <div className="container">
          <SectionTitle eyebrow="Style" title="Men's Fashion Gallery" />
          <div className="gallery-grid">
            {gallery.map((g, i) => (
              <motion.figure key={g.id} className={`gallery-item ${g.size}`} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}>
                <SmartImage src={g.src} alt={g.alt} fallbackIndex={i} />
                <figcaption>{g.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Kind Words" title="Customer Testimonials" subtitle="Sample testimonials shown for layout only. These are not verified customer reviews." />
          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div key={t.id} className="col-md-4">
                <Reveal delay={i * 0.1} className="h-100">
                  <blockquote className="testimonial">
                    <div className="stars" aria-hidden="true">{[...Array(5)].map((_, k) => <FaStar key={k} />)}</div>
                    <p>&ldquo;{t.text}&rdquo;</p>
                    <footer>{t.name} <span>· {t.role}</span></footer>
                  </blockquote>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" style={{ backgroundImage: `linear-gradient(rgba(24,37,31,.88), rgba(24,37,31,.88)), url(${SECTION_IMAGES.contact})` }}>
        <div className="container text-center">
          <SectionTitle light eyebrow="Get in Touch" title="Ready for a better fit?" />
          <Reveal>
            <p><FaPhoneAlt className="gold" /> <a href={`tel:+${SHOP.whatsapp}`}>{SHOP.phone}</a></p>
            <p><FaMapMarkerAlt className="gold" /> {SHOP.address}</p>
            <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
              <WhatsAppButton label="WhatsApp Enquiry" />
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn-luxe btn-outline-light-luxe">Visit Our Shop</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
