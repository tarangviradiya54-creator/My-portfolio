export default function Contact() {
  return (
    <section className="contact-section">
      <h2>Contact Me</h2>
      <p>Feel free to reach out using the form below.</p>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
