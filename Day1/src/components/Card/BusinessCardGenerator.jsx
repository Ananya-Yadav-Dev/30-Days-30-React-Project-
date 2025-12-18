import React, { useState } from 'react';
import Cards from "./Cards";


export default function BusinessCardGenerator() {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    phone: '',
    email: '',
    website: '',
    companyName: ''
  });

  const [cardData, setCardData] = useState({
    name: 'FULL NAME',
    position: 'CEO & Founder',
    phone: '415-999-9999',
    email: 'john@email.com',
    website: 'website.com',
    companyName: 'LOGO'
  });

  const cardsData = [
    { bg: 'bg-blue', text: 'text-yellow' },
    { bg: 'bg-slate', text: 'text-orange' },
    { bg: 'bg-teal', text: 'text-lime' },
    { bg: 'bg-sky', text: 'text-dark' },
    { bg: 'bg-green', text: 'text-dark' },
    { bg: 'bg-purple', text: 'text-amber' }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = () => {
    setCardData({
      name: formData.name || 'FULL NAME',
      position: formData.position || 'CEO & Founder',
      phone: formData.phone || '415-999-9999',
      email: formData.email || 'john@email.com',
      website: formData.website || 'website.com',
      companyName: formData.companyName || 'LOGO'
    });
  };

  return (
    <>

      <div className="app-container">
        <div className="max-width-container">

          <div className="header">
            <h1 className="header-title">Business Card Generator</h1>
            <p className="header-subtitle">Create your professional business cards</p>
          </div>


          <div className="search-bar">
            <div className="input-wrapper">
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Position</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  placeholder="CEO & Founder"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Your Company"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="415-999-9999"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@email.com"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Website</label>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  placeholder="website.com"
                  className="input-field"
                />
              </div>
            </div>
            <button className="search-button" onClick={handleSearch}>
              Generate Cards
            </button>
          </div>

          <Cards cardsData={cardsData} cardData={cardData} />
        </div>
      </div>
    </>
  );
}