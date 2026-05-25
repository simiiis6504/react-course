import { useState } from 'react';
import { Link } from 'react-router-dom';

const getInitials = (name) => {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
};

const ContactList = ({ contacts, deleteContact, editContact }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [search, setSearch] = useState('');

  const filtered = contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 className="page-title" style={{ margin: 0 }}>Contact List</h1>
        <input 
          className="search-bar" 
          placeholder="Search contacts..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
        />
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <p>No contacts found.</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map(contact => (
          <div key={contact.id} className="card" style={{ padding: '16px 20px', margin: 0 }}>
            {editingId === contact.id ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <input name="name" className="form-input" value={editForm.name} onChange={handleEditChange} placeholder="Name" />
                <input name="phone" className="form-input" value={editForm.phone} onChange={handleEditChange} placeholder="Phone" />
                <input name="email" className="form-input" value={editForm.email} onChange={handleEditChange} placeholder="Email" />
                <input name="address" className="form-input" value={editForm.address} onChange={handleEditChange} placeholder="Address" />
                <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <button className="btn btn-primary" onClick={() => { editContact(editForm); setEditingId(null); }}>Save</button>
                  <button className="btn btn-ghost" onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div className="avatar">{getInitials(contact.name)}</div>
                  <div>
                    <Link to={`/contacts/${contact.id}`} style={{ fontWeight: '600', color: 'var(--primary)', textDecoration: 'underline', textDecorationColor: 'transparent', transition: '0.2s' }}>
                      {contact.name}
                    </Link>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{contact.phone}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => { setEditingId(contact.id); setEditForm(contact); }}>Edit</button>
                  <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '0.8rem', color: '#EF4444' }} onClick={() => deleteContact(contact.id)}>Remove</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;