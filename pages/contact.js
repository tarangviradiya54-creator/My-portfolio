export default function Contact() {
  return (
    <section className="section">
      <h1>Contact Me</h1>
      <p>Have a question or want to work together?</p>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit" className="btn">Send Message</button>
      </form>
    </section>
  )
}
