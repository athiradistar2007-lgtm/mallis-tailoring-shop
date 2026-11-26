import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import SmartImage from './SmartImage.jsx';
import { waLink } from '../data/site';

export const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      layout
    >
      <Link to={`/shop/${product.id}`} className="product-img">
        <SmartImage src={product.image} alt={product.name} fallbackIndex={index} />
      </Link>
      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <h3><Link to={`/shop/${product.id}`}>{product.name}</Link></h3>
        <div className="product-price">{formatPrice(product.price)}</div>
        <div className="d-flex gap-2">
          <Link to={`/shop/${product.id}`} className="btn-luxe btn-dark-luxe btn-sm-luxe">View Details</Link>
          <a href={waLink(`Hello, I am interested in ${product.name} (${formatPrice(product.price)}).`)} target="_blank" rel="noreferrer" className="btn-luxe btn-gold btn-sm-luxe" aria-label={`Enquire about ${product.name} on WhatsApp`}>
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
