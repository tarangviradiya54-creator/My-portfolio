"use client";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">
         Tarang Viradiya<span className="dot">.</span>
        </h1>
      </div>

      <div className="navbar-center">
        <Link href="/">Home</Link>
        <Link href="/skills">Skills</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
       
      </div>

      <div className="navbar-right">
        
        <Link href="/contact" className="contact-btn">
          Contact
          <Image
            src="/arrow-icon.png"
            alt="arrow icon"
            width={16}
            height={16}
            className="arrow-icon"
          />
        </Link>
      </div>
    </nav>
  );
}
