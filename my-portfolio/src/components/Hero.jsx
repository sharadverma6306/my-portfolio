import hero from "../assets/hero.png";
import "./Hero.css";

function Hero() {

  const github = () => {
    window.open("https://github.com/sharadverma6306", "_blank");
  };

  const linkedin = () => {
    window.open("https://www.linkedin.com/in/sharadverma6306", "_blank");
  };

  const resume = () => {
    window.open("/Sharad_Verma_Resume.pdf", "_blank");
  };

  return (
    <section className="hero" id="hero">

      <img src={hero} alt="Sharad Verma" className="hero-image" />

      <h1>Sharad Verma</h1>

      <h3>Data Science & AI Enthusiast</h3>

      <p>
        B.Tech Computer Science student passionate about
        Machine Learning, Artificial Intelligence and Data Science.
      </p>

      <div className="hero-buttons">
        <button onClick={resume}>Download Resume</button>

        <button onClick={github}>GitHub</button>

        <button onClick={linkedin}>LinkedIn</button>
      </div>

    </section>
  );
}

export default Hero;