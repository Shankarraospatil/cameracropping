import React, { useState, useRef, useCallback } from 'react';
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera } from '@fortawesome/free-solid-svg-icons';

function App() {
  const partNumberFileRef = useRef(null);
  const partNameFileRef = useRef(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [crop, setCrop] = useState({ unit: '%', width: 50, aspect: undefined });
  const [fieldName, setFieldName] = useState('');
  const [imageRef, setImageRef] = useState(null);

  // When image loads, store a ref to it
  const onImageLoaded = useCallback((img) => {
    setImageRef(img);
  }, []);

  const handleIconClick = (ref) => {
    if (ref.current) {
      ref.current.click();
    }
  };

  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (!file) return;
    setFieldName(field);

    if (file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setCrop({ unit: '%', width: 50, aspect: undefined });
    } else {
      alert('Please select an image file for cropping.');
      setSelectedImage(null);
    }
  };

  return (
    <div style={{ width: 350, margin: '30px auto', fontFamily: 'sans-serif' }}>
      {/* Part Number Input */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: 5 }}>
          Part Number
        </label>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Enter part number"
            style={{ width: '100%', padding: '10px 40px 10px 10px', fontSize: 16 }}
          />
          <FontAwesomeIcon
            icon={faCamera}
            style={{
              position: 'absolute',
              right: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#888',
              cursor: 'pointer',
            }}
            onClick={() => handleIconClick(partNumberFileRef)}
          />
          <input
            type="file"
            accept="image/*"
            ref={partNumberFileRef}
            style={{ display: 'none' }}
            onChange={(e) => handleFileChange(e, 'Part Number')}
          />
        </div>
      </div>

      {/* Part Name Input */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: 5 }}>
          Part Name
        </label>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Enter part name"
            style={{ width: '100%', padding: '10px 40px 10px 10px', fontSize: 16 }}
          />
          <FontAwesomeIcon
            icon={faCamera}
            style={{
              position: 'absolute',
              right: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#888',
              cursor: 'pointer',
            }}
            onClick={() => handleIconClick(partNameFileRef)}
          />
          <input
            type="file"
            accept="image/*"
            ref={partNameFileRef}
            style={{ display: 'none' }}
            onChange={(e) => handleFileChange(e, 'Part Name')}
          />
        </div>
      </div>

      {/* Crop UI */}
      {selectedImage && (
        <div>
          <div style={{ marginBottom: 10 }}>
            <strong>Cropping for:</strong> {fieldName}
          </div>
          <ReactCrop
            src={selectedImage}
            crop={crop}
            onChange={(newCrop) => setCrop(newCrop)}
            onImageLoaded={onImageLoaded}
            keepSelection={true}
          />
        </div>
      )}
    </div>
  );
}

export default App;








