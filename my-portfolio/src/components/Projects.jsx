import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>Projects</h2>

      <div className="project-container">

        <div className="project-card">
          <h3>Student Performance Predictor</h3>
          <p>
            Machine Learning project that predicts student performance
            using Python, Pandas and Scikit-Learn.
          </p>
        </div>

        <div className="project-card">
          <h3>AI Lie Detection</h3>
          <p>
            Deep Learning project that detects deception using facial
            expressions and voice analysis.
          </p>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>
            Responsive personal portfolio built using React and CSS.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Projects;