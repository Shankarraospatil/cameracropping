// src/App.js
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera } from '@fortawesome/free-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';

// Add the icon to the library (optional but clean)
library.add(faCamera);

function App() {
  const inputStyle = {
    width: '100%',
    padding: '10px 40px 10px 10px',
    fontSize: '16px',
    boxSizing: 'border-box',
  };

  const iconStyle = {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#888',
    cursor: 'pointer',
  };

  const inputGroupStyle = {
    marginBottom: '20px',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
  };

  const inputWrapperStyle = {
    position: 'relative',
  };

  const formContainerStyle = {
    width: '300px',
    margin: '50px auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  };

  return (
    <div style={formContainerStyle}>
      <div style={inputGroupStyle}>
        <label style={labelStyle}>Part Number</label>
        <div style={inputWrapperStyle}>
          <input type="text" placeholder="Enter part number" style={inputStyle} />
          <FontAwesomeIcon icon={faCamera} style={iconStyle} />
        </div>
      </div>

      <div style={inputGroupStyle}>
        <label style={labelStyle}>Part Name</label>
        <div style={inputWrapperStyle}>
          <input type="text" placeholder="Enter part name" style={inputStyle} />
          <FontAwesomeIcon icon={faCamera} style={iconStyle} />
        </div>
      </div>
    </div>
  );
}

export default App;
