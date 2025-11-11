import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
    return(     
                <section className="hero container">
                    <Image src="/profile.jpg" alt="profile" height={250} width={250} className="profile-img" />
                    <h3>Hi — I&apos;m Tarang Viradiya</h3>

                    <h1>
                        <span className="accent">frontend web developer</span>
                        <span className="accent">building modern interfaces</span>
                    </h1>

                    <p>
                        I&apos;m a front-end focused developer who builds accessible, responsive interfaces for web and mobile.
                        I enjoy turning design concepts into production-ready code using modern tools like React and Next.js.
                    </p>

                    <div className="hero-buttons">
                        <Link href="/contact"><button className="btn-primary">contact me →</button></Link>
                        <Link href="/resume"><button className="btn-outline">my resume ⬇</button></Link>
                    </div>
                </section>

    )
}