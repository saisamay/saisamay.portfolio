import { useState } from 'react';
import { PortfolioHeader } from '../../PortfolioProjects';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [formMessage, setFormMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = [`Name: ${formData.name}`, `Reply to: ${formData.email}`, '', formData.message].join('\n');
    window.location.href = `mailto:saisamaysilla@gmail.com?subject=${encodeURIComponent('Portfolio inquiry')}&body=${encodeURIComponent(body)}`;
    setFormMessage({ type: 'notice', text: 'Send the draft from your email app. If nothing opened, email saisamaysilla@gmail.com directly.' });
  };

  return (
    <main className="portfolio-page">
      <PortfolioHeader title="Contact" description="Have a project in mind? Let’s talk." />
      <div className="portfolio-content portfolio-contact">
        {formMessage && (
          <div id="form-messages" className={`form-messages ${formMessage.type}`} role="alert" aria-live="polite" aria-atomic="true">
            {formMessage.text}
          </div>
        )}

        <form id="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">
              Full Name <span className="required" aria-label="required">*</span>
            </label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              aria-describedby="name-hint" 
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
            />
            <div id="name-hint" className="field-hint">Enter your first and last name</div>
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address <span className="required" aria-label="required">*</span>
            </label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              aria-describedby="email-hint" 
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
            />
            <div id="email-hint" className="field-hint">I'll use this to respond to your message</div>
          </div>

          <div className="form-group message-group">
            <label htmlFor="message">
              Message <span className="required" aria-label="required">*</span>
            </label>
            <textarea 
              id="message" 
              name="message" 
              required 
              aria-describedby="message-hint message-counter" 
              placeholder="Give me your best project ideas!"
              maxLength={1500} value={formData.message}
              onChange={handleChange}
            ></textarea>
            <div className="message-footer">
              <div id="message-hint" className="field-hint">Drop your message here</div>
              <div id="message-counter" className="character-counter" aria-live="polite">
                {formData.message.length}/1500
              </div>
            </div>
          </div>

          <button type="submit" className="submit-button">
            <span className="button-text">Open email draft</span>
          </button>
        </form>
      </div>
    </main>
  );
};

export default Contact;
