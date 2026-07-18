import "./Skills.css";

function Skills() {
  const skills = [
    "Python",
    "C Programming",
    "Java",
    "React",
    "HTML",
    "CSS",
    "JavaScript",
    "SQL",
    "MySQL",
    "Pandas",
    "NumPy",
    "Scikit-Learn",
    "Git",
    "GitHub",
  ];

  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-box" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;