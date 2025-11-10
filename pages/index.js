export default function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <imgge src="/profile.jpg" alt="Profile" className="profile-img" />
        <h1>Hello, Im <span>Your Name</span></h1>
        <p>
          Im a passionate <b>Frontend Developer</b> who loves creating clean, user-friendly web experiences.
          Skilled in React, Next.js, and modern web technologies.
        </p>
        <div className="contact-info">
          <a href="mailto:youremail@example.com" className="btn">Contact Me</a>
          <a href="https://github.com/yourusername" target="_blank" className="btn secondary">GitHub</a>
        </div>
      </div>
    </section>
  )
}
