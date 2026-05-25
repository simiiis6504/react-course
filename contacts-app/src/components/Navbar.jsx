import { Link, useLocation } from "react-router-dom";

const Navbar = ({ toggleTheme, isDark }) => {
  const { pathname } = useLocation();

  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', height: 'var(--nav-height)',
      background: 'var(--surface)', borderBottom: '1px solid var(--border)', 
      display: 'flex', alignItems: 'center', padding: '0 24px', 
      justifyContent: 'space-between', zIndex: 100
    }}>
      <Link to="/" style={{ fontWeight: '600', fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
        /contacts
      </Link>
      
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Link to="/" className="btn btn-ghost" style={{ background: pathname === '/' ? 'var(--accent-soft)' : 'transparent' }}>Home</Link>
        <Link to="/contacts" className="btn btn-ghost" style={{ background: pathname === '/contacts' ? 'var(--accent-soft)' : 'transparent' }}>List</Link>
        <Link to="/add" className="btn btn-ghost" style={{ background: pathname === '/add' ? 'var(--accent-soft)' : 'transparent' }}>+ Add</Link>
        
        <button onClick={toggleTheme} style={{ 
          background: 'transparent', border: 'none', 
          fontSize: '1.2rem', cursor: 'pointer', marginLeft: '12px' 
        }}>
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;