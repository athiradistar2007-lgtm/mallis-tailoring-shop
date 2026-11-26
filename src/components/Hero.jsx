import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SmartImage from './SmartImage.jsx';
import { HERO } from '../data/images';
import { waLink } from '../data/site';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <motion.span className="eyebrow" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              Karaikudi · Men &amp; Boys
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              Tailored to <em>you.</em><br />Made to be worn well.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}>
              Malli&apos;s Tailoring Shop brings custom stitching, careful measurements and quality menswear together for boys and men.
            </motion.p>
            <motion.div className="d-flex flex-wrap gap-3" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}>
              <Link to="/shop" className="btn-luxe btn-gold">Explore Collection</Link>
              <a href={waLink('Hello, I would like to book tailoring.')} target="_blank" rel="noreferrer" className="btn-luxe btn-outline-light-luxe">Book Tailoring</a>
            </motion.div>
          </div>
          <div className="col-lg-6">
            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
              <SmartImage src={HERO.main} alt="Man in a tailored dark suit" className="hero-main" fallbackIndex={0} />
              <SmartImage src={HERO.side} alt="Close view of a tailored jacket" className="hero-side" fallbackIndex={3} />
              <div className="hero-badge">Custom<br />Stitching</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
