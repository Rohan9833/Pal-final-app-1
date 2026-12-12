import { Link, Route, Routes } from 'react-router-dom';
import StorefrontPage from '../features/storefront/StorefrontPage.jsx';
import './app.css';

function NotFoundPage() {
  return (
    <main className="page-shell">
      <p className="eyebrow">Pal Electrical Plumbing and Hardware</p>
      <h1>Page not found</h1>
      <Link className="text-link" to="/">Return to the store</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StorefrontPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
