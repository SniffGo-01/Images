import React, { useState } from 'react';
import './App.css';

function ImageUploadPreview() {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith("image/")) {
      const imageURL = URL.createObjectURL(file);
      setPreview(imageURL);
    } else {
      setPreview(null);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} style={{ width: '300px', marginTop: '20px', border: '0px', borderRadius: '8px', backgroundColor: '#4285f4' }}/>

      {preview && (
        <img
          src={preview}
          alt="Preview"
          style={{ width: '300px', marginTop: '20px' }}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <div>
        <img src="/logo.png" className="logo" alt="Logo" />
      </div>
      <ImageUploadPreview />
      <h4>&copy; 2025 SniffGo</h4>
    </div>
  );
}

export default App;
