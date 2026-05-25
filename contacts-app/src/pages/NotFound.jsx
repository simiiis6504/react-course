import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="page-container" style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--border)', marginBottom: '10px' }}>404</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>The route you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
  );
};

export default NotFound;