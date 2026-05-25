import { useParams, Link, useNavigate } from "react-router-dom";

const getInitials = (name) => {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
};

const ContactDetails = ({ contacts }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const contact = contacts.find(c => c.id === id);

  if (!contact) {
    return (
      <div className="page-container" style={{ textAlign: 'center', paddingTop: '100px' }}>
        <h2 style={{ color: 'var(--text-muted)' }}>Contact not found.</h2>
        <Link to="/contacts" className="btn btn-primary" style={{ marginTop: '20px' }}>Return to List</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <button className="btn btn-ghost" style={{ border: 'none', padding: 0, marginBottom: '24px' }} onClick={() => navigate(-1)}>
        ← Back
      </button>
      
      <div className="card" style={{ maxWidth: '500px', margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
          <div className="avatar avatar-lg">{getInitials(contact.name)}</div>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '600', lineHeight: 1.2 }}>{contact.name}</h1>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px', fontFamily: 'monospace' }}>ID: {contact.id}</p>
          </div>
        </div>
        
        <div className="divider"></div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <p className="label">Phone</p>
            <p style={{ fontWeight: '500' }}>{contact.phone}</p>
          </div>
          <div>
            <p className="label">Email</p>
            <p style={{ fontWeight: '500' }}>{contact.email}</p>
          </div>
          <div>
            <p className="label">Address</p>
            <p style={{ fontWeight: '500' }}>{contact.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;