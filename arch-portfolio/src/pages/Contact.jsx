import { useState } from 'react';
import './Contact.css';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  // const handleSubmit = e => {
  //   e.preventDefault();
  //   // In a real portfolio, connect to a form service like Formspree or EmailJS
  //   setSent(true);
  // };


const handleSubmit = async (e) => {
  e.preventDefault();
  const { error } = await supabase
    .from('messages')
    .insert([form]);

  if (!error) setSent(true);
  else alert('Something went wrong. Please email me directly.');
};

  return (
    <main className="contact">
      <div className="contact-hero">
        <span className="section-label">Contact</span>
        <h1 className="contact-title">
          Let's make <br />
          <em>something</em> together.
        </h1>
        <p className="contact-desc">
          Available for internships, collaborations, and student competitions. Always happy to discuss architecture, design, and ideas.
        </p>
      </div>

      <div className="contact-body">
        {/* FORM */}
        <div className="contact-form-wrap">
          {sent ? (
            <div className="contact-success">
              <div className="success-icon">✓</div>
              <h3>Message received.</h3>
              <p className="mono">I'll get back to you within 2 days.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label className="mono">Your Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Abhay Singh"
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="mono">Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="abhaysingh@studio.in"
                    required
                  />
                </div>
              </div>
              <div className="form-field">
                <label className="mono">Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity"
                  required
                />
              </div>
              <div className="form-field">
                <label className="mono">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or collaboration…"
                  rows={6}
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Send Message →
              </button>
            </form>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="contact-sidebar">
          <div className="contact-info">
            <span className="section-label">Direct Contact</span>
            <a href="mailto:aria.mehta@arch.edu" className="contact-link">
              <span className="mono contact-link-label">Email</span>
              <span className="contact-link-value">abhaysingh@arch.edu</span>
            </a>
            <a href="#" className="contact-link">
              <span className="mono contact-link-label">Instagram</span>
              <span className="contact-link-value">abheyyy1528</span>
            </a>
            <a href="#" className="contact-link">
              <span className="mono contact-link-label">LinkedIn</span>
              <span className="contact-link-value">/in/abhay-singh-arch</span>
            </a>
          </div>

          <div className="contact-availability">
            <span className="avail-dot" />
            <div>
              <span className="mono avail-label">Status</span>
              <p className="avail-text">Open to Summer 2026 Internships</p>
              <p className="avail-sub mono">Jaipur / New Delhi / Remote</p>
            </div>
          </div>

          <div className="contact-resume">
            <a href="#" className="btn-ghost" style={{ display: 'inline-block', textAlign: 'center', width: '100%' }}>
              Download CV / Portfolio PDF
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
