import './Contact.css';

export default function Contact() {
  const formAction = async (formData) => {
    // Leverage React 19 features, formData is automatically populated
    const data = Object.fromEntries(formData.entries());
    console.log('Form Submitted Data:', data);
    alert('Form submitted successfully! Check console for data.');
    
    // In a real application, you would send this to your backend
    // await fetch('/api/contact', { ... })
  };

  return (
    <section className="contact-section container">
      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you. Send us a message below.</p>
      </div>

      <div className="form-wrapper">
        <form action={formAction} className="contact-form">
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              name="username" 
              placeholder="Your name" 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="you@example.com" 
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" 
              name="message" 
              placeholder="How can we help you?" 
              rows="5" 
              required
            ></textarea>
          </div>

          <button type="submit" className="btn submit-btn">Send Message</button>
        </form>
      </div>
    </section>
  );
}
