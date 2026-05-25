import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddContact = ({ addContact }) => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    if (!form.email.trim()) errs.email = "Email is required";
    if (!form.address.trim()) errs.address = "Address is required";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    addContact(form);
    navigate('/contacts');
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Add Contact</h1>
      <p className="page-subtitle">Save a new contact to your list.</p>
      
      <div className="card" style={{ maxWidth: '500px' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="label">Name</label>
            <input name="name" className="form-input" value={form.name} onChange={handleChange} />
            {errors.name && <span style={{ color: '#EF4444', fontSize: '12px' }}>{errors.name}</span>}
          </div>
          <div className="form-group">
            <label className="label">Phone</label>
            <input name="phone" className="form-input" value={form.phone} onChange={handleChange} />
            {errors.phone && <span style={{ color: '#EF4444', fontSize: '12px' }}>{errors.phone}</span>}
          </div>
          <div className="form-group">
            <label className="label">Email</label>
            <input name="email" type="email" className="form-input" value={form.email} onChange={handleChange} />
            {errors.email && <span style={{ color: '#EF4444', fontSize: '12px' }}>{errors.email}</span>}
          </div>
          <div className="form-group">
            <label className="label">Address</label>
            <input name="address" className="form-input" value={form.address} onChange={handleChange} />
            {errors.address && <span style={{ color: '#EF4444', fontSize: '12px' }}>{errors.address}</span>}
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Save Contact</button>
        </form>
      </div>
    </div>
  );
};

export default AddContact;