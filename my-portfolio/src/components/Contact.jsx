import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">

        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea
          rows="6"
          placeholder="Write your message..."
        ></textarea>

        <button>Send Message</button>

      </div>
    </section>
  );
}

export default Contact;