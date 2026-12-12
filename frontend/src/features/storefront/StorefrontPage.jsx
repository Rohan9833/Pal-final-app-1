import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, ShoppingBag, Zap } from 'lucide-react';
import { api } from '../../shared/api/client.js';

const categories = ['Electricals', 'Plumbing', 'Hardware'];

export default function StorefrontPage() {
  const [health, setHealth] = useState('Checking store connection…');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    api.get('/health')
      .then((data) => {
        if (active) setHealth(data.message || 'Store API connected');
      })
      .catch(() => {
        if (active) setHealth('Store is being set up');
      });
    return () => { active = false; };
  }, []);

  return (
    <div className="storefront">
      <header className="site-header">
        <button className="icon-button" type="button" aria-label="Open menu">
          <Menu size={22} />
        </button>
        <Link className="brand" to="/" aria-label="Pal home">
          <span className="brand-mark"><Zap size={18} strokeWidth={2.1} /></span>
          <span className="brand-name">PAL<span> electrical · plumbing · hardware</span></span>
        </Link>
        <form className="search-box" onSubmit={(event) => event.preventDefault()}>
          <Search size={18} />
          <input
            aria-label="Search products"
            placeholder="Search products and brands"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </form>
        <button className="icon-button cart-button" type="button" aria-label="Shopping cart">
          <ShoppingBag size={21} />
          <span className="cart-count">0</span>
        </button>
      </header>

      <main>
        <section className="welcome">
          <div>
            <p className="eyebrow">Your neighbourhood electrical, plumbing & hardware store</p>
            <h1>Everything your home needs.<br /><em>One trusted store.</em></h1>
            <p className="welcome-copy">Browse essentials from Pal. Place your order online and our team will call to confirm delivery and payment.</p>
          </div>
          <div className="welcome-symbol" aria-hidden="true"><Zap size={74} strokeWidth={1.2} /></div>
        </section>

        <section className="category-section" aria-labelledby="category-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Explore the shop</p>
              <h2 id="category-title">Shop by category</h2>
            </div>
            <span className="muted">More products coming soon</span>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <article className="category-card" key={category}>
                <span className="category-index">0{index + 1}</span>
                <h3>{category}</h3>
                <p>{index === 0 ? 'Wires, switches, lights and more' : index === 1 ? 'Pipes, taps, fittings and more' : 'Tools, locks, fasteners and more'}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="product-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The everyday essentials</p>
              <h2>Discover products</h2>
            </div>
            <button className="filter-button" type="button" disabled>Filter & sort · Coming soon</button>
          </div>
          <div className="empty-state">
            <div className="empty-icon"><ShoppingBag size={25} /></div>
            <h3>Our catalogue is getting ready</h3>
            <p>Products will appear here as they are added by the shop admin.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">PAL <span>Electrical Plumbing and Hardware</span></div>
        <div className="footer-details">
          <a href="tel:+919833247309">98332 47309</a>
          <a href="tel:+918104457588">81044 57588</a>
          <span>Open daily · 8:30 AM – 10:00 PM</span>
        </div>
        <small>{health}</small>
      </footer>
    </div>
  );
}
