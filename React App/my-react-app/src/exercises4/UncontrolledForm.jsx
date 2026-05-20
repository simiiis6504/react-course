import React, { useRef, useState } from 'react';

function UncontrolledForm() {
  const inputRef = useRef(null);
  
  const [displayedValue, setDisplayedValue] = useState('');

  const handleShowValue = () => {
    const currentInputValue = inputRef.current.value.trim();

    if (currentInputValue) {
      setDisplayedValue(currentInputValue);
    } else {
      setDisplayedValue('Nothing to display');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h3>Uncontrolled Form Task</h3>
      
      <input 
        type="text" 
        ref={inputRef} 
        placeholder="Type something here..." 
        style={{ padding: '8px', marginRight: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      
      <button 
        onClick={handleShowValue}
        style={{ padding: '8px 12px', cursor: 'pointer', borderRadius: '4px', backgroundColor: '#007bff', color: 'white', border: 'none' }}
      >
        Show Value
      </button>

      {displayedValue && (
        <p style={{ marginTop: '15px', fontStyle: 'italic', color: '#333' }}>
          {displayedValue}
        </p>
      )}
    </div>
  );
}

export default UncontrolledForm;