import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // This form doesn't submit anywhere real — it just simulates success.
    setSent(true);
  }

  return (
    <main className="page">
      <span className="eyebrow">get in touch</span>
      <h1>Contact</h1>

      <div className="card" style={{ marginTop: 18 }}>
        <p>
          📧 <strong>maye.delacruz@example.com</strong>
          <br />
          🔗 <a href="https://github.com/mayedelacruz" target="_blank" rel="noreferrer">
            github.com/your-username
          </a>
          <br />
          🔗 <a href="https://linkedin.com/in/mayedelacruz" target="_blank" rel="noreferrer">
            linkedin.com/in/your-username
          </a>
        </p>

        <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Say hi! 🌸"
              required
            />
          </div>
          <button type="submit" className="btn">
            💌 Send message
          </button>

          {sent && (
            <p className="success-msg">
              Thanks {form.name || 'friend'}! Your message was "sent" (this
              demo form doesn't actually deliver anywhere).
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
