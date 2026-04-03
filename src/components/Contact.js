import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  // Your EmailJS credentials
  const SERVICE_ID = 'service_sj9befo';
  const TEMPLATE_ID = 'template_s5jt7di';
  const PUBLIC_KEY = 'bO1YyxSrpCdexGV1Y';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'vinicious40@gmail.com',
          reply_to: formData.email
        },
        PUBLIC_KEY
      );

      if (result.text === 'OK') {
        setStatus({ 
          type: 'success', 
          message: '✅ Message sent successfully! I will get back to you soon.' 
        });
        setFormData({ name: '', email: '', message: '' });
        
        setTimeout(() => {
          setStatus({ type: '', message: '' });
        }, 5000);
      }
    } catch (error) {
      console.error('Email error:', error);
      setStatus({ 
        type: 'error', 
        message: '❌ Failed to send message. Please email me directly at vinicious40@gmail.com' 
      });
    } finally {
      setIsSending(false);
    }
  };

  // WhatsApp link (Kenya code +254 without leading 0)
  const phoneNumber = '254796170980';
  const whatsappLink = `https://wa.me/${phoneNumber}`;

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-content">
          <div className="contact-info fade-in">
            <h3>Let's Connect</h3>
            <p>I'm always interested in hearing about new projects and opportunities.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <span>📧</span>
                <a href="mailto:vinicious40@gmail.com">vinicious40@gmail.com</a>
              </div>
              <div className="contact-item">
                <span>📍</span>
                <span>Nairobi, Kenya</span>
              </div>
              <div className="contact-item">
                <span>📱</span>
                <a href="tel:0796170980">0796170980</a>
              </div>
              <div className="contact-item whatsapp-item">
                <span>💬</span>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-link">
                  <span>Chat on WhatsApp</span>
                  <span className="wa-badge">📲</span>
                </a>
              </div>
            </div>
          </div>
          
          <form className="contact-form fade-in" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            {status.message && (
              <div className={`status-message ${status.type}`}>
                {status.message}
              </div>
            )}
            
            <button type="submit" className="btn btn-primary" disabled={isSending}>
              {isSending ? '📧 Sending...' : '📧 Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;