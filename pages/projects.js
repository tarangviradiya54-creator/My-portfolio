export default function Projects() {
  return (
    <section className="section">
      <h1>My Projects</h1>
      <div className="projects">
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>A responsive portfolio built with Next.js and modern CSS.</p>
          <a href="#" target="_blank" className="btn secondary">View Project</a>
        </div>
        <div className="project-card">
          <h3>Weather App</h3>
          <p>A weather app using OpenWeather API and React Hooks.</p>
          <a href="#" target="_blank" className="btn secondary">View Project</a>
        </div>
      </div>
    </section>
  )
}
