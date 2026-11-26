import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { SECTION_IMAGES } from '../data/images';

const blocks = [
  { id: 'story', eyebrow: 'Our Story', title: 'A neighbourhood tailor in Karaikudi', img: SECTION_IMAGES.story, alt: 'Sewing and tailoring work', text: ['Malli\'s Tailoring Shop is on Kopadaiamman Kovil Street in Karaikudi, serving boys and men who want clothes that fit properly.', 'We combine stitching to measure with a selection of ready menswear, so you can get what you need in one place.'] },
  { id: 'philosophy', eyebrow: 'Our Philosophy', title: 'Good fit comes first', img: SECTION_IMAGES.philosophy, alt: 'Man in a well-fitted suit', text: ['A well-fitted garment feels comfortable and looks better. We take time to understand how you like to wear your clothes.', 'We believe in honest advice, clear timelines and finishing that holds up wash after wash.'] },
  { id: 'speciality', eyebrow: 'Our Speciality', title: "Men's and boys' tailoring", img: SECTION_IMAGES.intro, alt: 'Shirts hanging on a rail', text: ['Shirts, pants, formal wear and custom pieces are our core work. We also handle alterations that save clothes you already own.', 'We cater only to men and boys, so our attention stays on getting menswear right.'] },
  { id: 'quality', eyebrow: 'Quality & Fitting', title: 'Careful from measurement to final trial', img: SECTION_IMAGES.fitting, alt: 'Man in a dark casual outfit', text: ['Accurate measurements, careful cutting and neat stitching make the difference. A final fitting lets us adjust before you take your garment home.'] },
];
const reasons = ['Personal measurements for every order', 'Neat stitching and finishing', 'Menswear and accessories in one place', 'Clear, friendly communication', 'Alterations for clothes you already own', 'Located in the heart of Karaikudi'];

export default function About() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: `linear-gradient(rgba(24,37,31,.8), rgba(24,37,31,.85)), url(${SECTION_IMAGES.aboutHero})` }}>
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>Tailoring with care, style with confidence</h1>
        </div>
      </section>

      {blocks.map((b, i) => (
        <section key={b.id} className={`section ${i % 2 ? 'bg-cream-deep' : ''}`}>
          <div className="container">
            <div className={`row align-items-center g-5 ${i % 2 ? 'flex-lg-row-reverse' : ''}`}>
              <div className="col-lg-6">
                <Reveal x={i % 2 ? 30 : -30} y={0}>
                  <div className="about-img"><SmartImage src={b.img} alt={b.alt} fallbackIndex={i} /></div>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <SectionTitle align="start" eyebrow={b.eyebrow} title={b.title} />
                <Reveal delay={0.1}>{b.text.map((t) => <p key={t}>{t}</p>)}</Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section bg-forest text-cream">
        <div className="container">
          <SectionTitle light eyebrow="Why Us" title="Why choose Malli's Tailoring Shop" />
          <div className="row g-4">
            {reasons.map((r, i) => (
              <div key={r} className="col-md-6 col-lg-4">
                <Reveal delay={(i % 3) * 0.1}><div className="reason">{r}</div></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section text-center">
        <div className="container">
          <SectionTitle eyebrow="Visit or Message Us" title="Let's make something that fits you" />
          <Reveal className="d-flex flex-wrap gap-3 justify-content-center">
            <WhatsAppButton label="Chat on WhatsApp" />
            <Link to="/contact" className="btn-luxe btn-dark-luxe">Contact Page</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
