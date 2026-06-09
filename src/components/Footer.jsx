import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p>&copy; {new Date().getFullYear()} World Atlas. All rights reserved.</p>
        <p>Built with React 19</p>
      </div>
    </footer>
  );
}
