import hero from "../assets/hero.png";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="hero">

      <img
        src={hero}
        alt="Sharad Verma"
        className="hero-image"
      />

      <h1>Sharad Verma</h1>

      <h3>Data Science & AI Enthusiast</h3>

      <p>
        B.Tech Computer Science student passionate about
        Machine Learning, Artificial Intelligence and Data Science.
      </p>

      <div className="hero-buttons">
        <button>Download Resume</button>
        <button>GitHub</button>
        <button>LinkedIn</button>
      </div>

    </section>
  );
}

export default Hero;