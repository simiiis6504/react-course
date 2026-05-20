import React, { useState } from 'react';

function LogStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

const handleToggle = () => {
    setIsLoggedIn(!isLoggedIn); 
  };

  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #ddd', 
      borderRadius: '8px',
      marginTop: '20px',
      textAlign: 'center'
    }}>
      {}
      <h2>
        {isLoggedIn ? "Welcome!" : "Please sign in."}
      </h2>

      {}
      <button onClick={handleToggle}>
        {isLoggedIn ? "Log Out" : "Log In"}
      </button>
    </div>
  );
}

export default LogStatus;