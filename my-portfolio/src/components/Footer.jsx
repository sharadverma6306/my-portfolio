import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h2>Sharad Verma</h2>

      <p>Data Science & AI Enthusiast</p>

      <div className="footer-links">

        <a
          href="https://github.com/sharadverma6306"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/sharadverma6306"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

      </div>

      <p className="copyright">
        © 2026 Sharad Verma. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;