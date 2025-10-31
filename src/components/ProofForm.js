import React, { useState, useEffect } from 'react';

function ProofForm({ onSubmit, userEmail }) {
  const [formData, setFormData] = useState({
    aadhaar: '',
    license: '',
    phone: '',
    pan: '',
    email: ''
  });

  useEffect(() => {
    setFormData(prev => ({ ...prev, email: userEmail }));
  }, [userEmail]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px', border: '1px solid #ccc', marginTop: '20px' }}>
      <h3>Proof Verification</h3>
      <input type="text" name="aadhaar" placeholder="Aadhaar Number" onChange={handleChange} required /><br />
      <input type="text" name="license" placeholder="Driving License Number" onChange={handleChange} required /><br />
      <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required /><br />
      <input type="text" name="pan" placeholder="PAN Card Number" onChange={handleChange} required /><br />
      <input type="email" name="email" value={formData.email} readOnly /><br />
      <button type="submit">Submit Proof</button>
    </form>
  );
}

export default ProofForm;
