import React, { useState } from 'react';

const LoginForm = () => {
  // Controlled input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Validation message states
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Reset messages on new submission
    setErrorMessage('');
    setSuccessMessage('');

    // Validation rules
    if (!email.includes('@')) {
      setErrorMessage('Invalid email: Must contain an "@" symbol.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Invalid password: Must be at least 6 characters long.');
      return;
    }

    // If both validations pass
    setSuccessMessage('Login successful! Welcome back.');
    
    // Optional: Clear form inputs on success
    setEmail('');
    setPassword('');
  };

  // Basic inline styling for a clean look
  const formStyle = {
    maxWidth: '400px',
    margin: '30px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontFamily: 'Arial, sans-serif'
  };

  const inputContainerStyle = {
    marginBottom: '15px'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold'
  };

  const inputStyle = {
    width: '100%',
    padding: '8px',
    boxSizing: 'border-box',
    borderRadius: '4px',
    border: '1px solid #ccc'
  };

  const buttonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px'
  };

  return (
    <div style={formStyle}>
      <h2>Login</h2>
      
      {/* Conditional message rendering */}
      {errorMessage && <p style={{ color: 'red', marginBottom: '15px' }}>{errorMessage}</p>}
      {successMessage && <p style={{ color: 'green', marginBottom: '15px' }}>{successMessage}</p>}

      <form onSubmit={handleSubmit}>
        <div style={inputContainerStyle}>
          <label style={labelStyle}>Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            placeholder="example@email.com"
          />
        </div>

        <div style={inputContainerStyle}>
          <label style={labelStyle}>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            placeholder="Enter your password"
          />
        </div>

        <button type="submit" style={buttonStyle}>Submit</button>
      </form>
    </div>
  );
};

export default LoginForm;