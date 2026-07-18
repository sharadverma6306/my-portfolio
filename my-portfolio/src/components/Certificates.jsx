import "./Certificates.css";

function Certificates() {
  const certificates = [
    "Oracle AI Foundations Associate",
    "Generative AI Essentials - TCS iON",
    "Adobe Firefly Professional",
    "Adobe Generative AI",
    "Deloitte Data Analytics",
    "Deloitte Cyber Security",
    "AI Engineer Certification",
    "AI & Data Scientist Certification",
  ];

  return (
    <section className="certificates" id="certificates">
      <h2>Certificates</h2>

      <div className="certificate-container">
        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <h3>{certificate}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;