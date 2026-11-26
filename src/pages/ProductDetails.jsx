import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';
import SmartImage from '../components/SmartImage.jsx';
import ProductCard, { formatPrice } from '../components/ProductCard.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { products } from '../data/products';

export default function ProductDetails() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === productId);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState('');

  useEffect(() => { setActive(0); setSize(''); }, [productId]);

  if (!product) {
    return (
      <section className="section text-center">
        <div className="container pt-5">
          <h1>Product not found</h1>
          <Link to="/shop" className="btn-luxe btn-dark-luxe mt-3">Back to Shop</Link>
        </div>
      </section>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const msg = `Hello, I am interested in ${product.name} (${formatPrice(product.price)})${size ? `, size ${size}` : ''}.`;

  return (
    <>
      <section className="section product-detail">
        <div className="container">
          <nav className="crumbs"><Link to="/shop">Shop</Link> / <span>{product.category}</span></nav>
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="detail-main"><SmartImage src={product.images[active]} alt={product.name} fallbackIndex={active} /></div>
              <div className="thumbs">
                {product.images.map((src, i) => (
                  <button key={src} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`View image ${i + 1}`}>
                    <SmartImage src={src} alt={`${product.name} view ${i + 1}`} fallbackIndex={i} />
                  </button>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <span className="eyebrow">{product.category}</span>
              <h1 className="detail-title">{product.name}</h1>
              <div className="detail-price">{formatPrice(product.price)} <small>sample price</small></div>
              <p>{product.description}</p>
              {product.sizes.length > 0 && (
                <div className="mb-4">
                  <h4 className="detail-label">Available Sizes</h4>
                  <div className="d-flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button key={s} className={`size-btn ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                    ))}
                  </div>
                </div>
              )}
              <WhatsAppButton label="Enquire on WhatsApp" message={msg} />
              <p className="small mt-3 muted">Availability and final price are confirmed at the shop.</p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-cream-deep">
          <div className="container">
            <SectionTitle eyebrow="You May Also Like" title="Related Products" />
            <div className="row g-4">
              {related.map((p, i) => <div key={p.id} className="col-6 col-lg-3"><ProductCard product={p} index={i} /></div>)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
