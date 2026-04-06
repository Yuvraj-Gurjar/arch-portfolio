import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">ABHAY</span>
          <p className="footer-tagline">Architecture Student<br />Malaviya National Institute of Technology,Jaipur</p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <span className="footer-col-title">Navigate</span>
            <Link to="/">Work</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Connect</span>
            <a href="mailto:aria.mehta@arch.edu">Email</a>
            <a href="#" target="_blank" rel="noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="mono">© {year} Abhay Singh — All rights reserved</span>
        <span className="mono">Jaipur, India</span>
      </div>
    </footer>
  );
}
