import { Link } from 'react-router-dom';

const Home = ({ contacts }) => {
  return (
    <div className="page-container">
      <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 className="page-title">Overview</h1>
          <p className="page-subtitle" style={{ margin: 0 }}>Welcome to your contact manager.</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '2rem', fontWeight: '700', lineHeight: 1 }}>{contacts.length}</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Contacts</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
        <Link to="/contacts" className="card card-link" style={{ textAlign: 'center', padding: '32px' }}>
          <h2 style={{ fontSize: '1.1rem' }}>View Contact List →</h2>
        </Link>
        <Link to="/add" className="card card-link" style={{ textAlign: 'center', padding: '32px' }}>
          <h2 style={{ fontSize: '1.1rem' }}>+ Add New Contact</h2>
        </Link>
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Technical Architecture
        </h3>
        <ul style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '16px' }}>
          <li><strong>Home:</strong> Dashboard overview receiving global state props.</li>
          <li><strong>Add Contact:</strong> Controlled form using <code>useState</code> to update the global array.</li>
          <li><strong>Contact List:</strong> Iterates over state to render entries. Includes inline edit/delete functionality.</li>
          <li><strong>Contact Details:</strong> Dynamic route (<code>/contacts/:id</code>) extracting URL params to find and render specific entries.</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;