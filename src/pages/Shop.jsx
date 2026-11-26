import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard.jsx';
import { products, categories } from '../data/products';

export default function Shop() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');

  const visible = useMemo(() => {
    let list = products.filter((p) =>
      (category === 'All' || p.category === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase()));
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, sort]);

  return (
    <>
      <section className="page-hero page-hero-plain">
        <div className="container">
          <span className="eyebrow">Shop</span>
          <h1>Men&apos;s clothing &amp; accessories</h1>
          <p>Browse our collection and enquire on WhatsApp. Prices are sample prices.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="shop-controls">
            <input type="search" className="form-control" placeholder="Search products…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search products" />
            <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by price">
              <option value="default">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
          <div className="chips" role="tablist" aria-label="Categories">
            {['All', ...categories].map((c) => (
              <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="text-center py-5">No products match your search.</p>
          ) : (
            <motion.div className="row g-4" layout>
              {visible.map((p, i) => <div key={p.id} className="col-6 col-lg-3"><ProductCard product={p} index={i} /></div>)}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
