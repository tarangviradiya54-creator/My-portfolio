import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="home-section">
      <div className="profile">
        <Image
          src="/profile.jpg" // ← Replace with your photo in /public
          alt="Profile"
          width={250}
          height={250}
          className="profile-img"
        />
        <h3>Hi! I am Tarang Viradiya 👋</h3>
      </div>

      <div className="intro">
        <h1>
          Frontend web developer <br /> bilding modern interfaces.
        </h1>
        <p>
          I am a front-end focused developer who builds accessible, responsive interfaces for web and mobile. I enjoy turning design concepts into production-ready code using modern tools like React and Next.js.
        </p>

        <div className="home-buttons">
          <Link href="/contact" className="contact-btn">contact me →</Link>
          <Link href="/Tarang-resume.pdf" className="resume-btn" download>my resume ⬇</Link>
        </div>
      </div>
    </section>
  );
}
