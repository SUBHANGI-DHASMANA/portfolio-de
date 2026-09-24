"use client";

import React, { useState, useEffect } from "react";
import Intro from "../components/Intro";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import ThemeToggle from "../components/ThemeToggle";


export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background blur change on scroll
      setIsScrolled(window.scrollY > 50);

      // Simple active section indicator spying
      const sections = ["home", "about", "skills", "experience", "projects", "certifications", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Credentials", id: "certifications" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <main className="portfolio-app">
      {/* Sticky Navigation Header */}
      <header className={`nav-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="#home" className="nav-logo mono-text">
            <span>SD</span>
            <span className="logo-dot">_</span>
          </a>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            {navItems.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? "active" : ""}`}
              >
                <span className="nav-number mono-text">0{idx + 1}.</span> {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button 
            className={`mobile-menu-toggle ${mobileMenuOpen ? "open" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <nav className="mobile-nav-links">
          {navItems.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`mobile-nav-link ${activeSection === item.id ? "active" : ""}`}
            >
              <span className="nav-number mono-text">0{idx + 1}.</span> {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Theme Toggle Element */}
      <ThemeToggle />

      {/* Page Sections */}
      <Intro />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />

      {/* Contact Section (Interactive Terminal themed) */}
      <section className="section contact-section" id="contact">
        <h2 className="section-title">06. Establish Connection</h2>
        
        <div className="contact-terminal glass-card">
          <div className="terminal-bar">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
            <span className="terminal-title mono-text">subhangi@remote:~/connection_handshake</span>
          </div>

          <div className="terminal-body mono-text">
            <p className="terminal-line"><span className="text-secondary">guest@web:~$</span> ping -c 3 subhangi.dhasmana</p>
            <p className="terminal-line text-muted">PING subhangi.dhasmana (127.0.0.1) 56(84) bytes of data.</p>
            <p className="terminal-line text-success">64 bytes from localhost: icmp_seq=1 ttl=64 time=0.045 ms</p>
            <p className="terminal-line text-success">64 bytes from localhost: icmp_seq=2 ttl=64 time=0.042 ms</p>
            <p className="terminal-line text-success">64 bytes from localhost: icmp_seq=3 ttl=64 time=0.049 ms</p>
            <p className="terminal-line"></p>
            
            <p className="terminal-line"><span className="text-secondary">guest@web:~$</span> cat contact_protocols.json</p>
            <div className="terminal-json">
              {`{`}
              <div className="json-line"><span className="json-key">&quot;location&quot;</span>: <span className="json-val">&quot;Delhi, India&quot;</span>,</div>
              <div className="json-line"><span className="json-key">&quot;email&quot;</span>: <a href="mailto:subhangi.dhasmana@gmail.com" className="json-val hover-underline">&quot;subhangi.dhasmana@gmail.com&quot;</a>,</div>
              <div className="json-line"><span className="json-key">&quot;phone&quot;</span>: <a href="tel:+918287334826" className="json-val hover-underline">&quot;+91 8287334826&quot;</a>,</div>
              <div className="json-line"><span className="json-key">&quot;linkedin&quot;</span>: <a href="https://linkedin.com/in/subhangidhasmana" target="_blank" rel="noopener noreferrer" className="json-val hover-underline">&quot;linkedin.com/in/subhangidhasmana&quot;</a>,</div>
              <div className="json-line"><span className="json-key">&quot;github&quot;</span>: <a href="https://github.com/SUBHANGI-DHASMANA" target="_blank" rel="noopener noreferrer" className="json-val hover-underline">&quot;github.com/SUBHANGI-DHASMANA&quot;</a></div>
              {`}`}
            </div>
            
            <p className="terminal-line"></p>
            <p className="terminal-line"><span className="text-secondary">guest@web:~$</span> <span className="cursor"></span></p>
          </div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="portfolio-footer">
        <div className="footer-container">
          <p className="footer-copyright mono-text">
            &copy; {new Date().getFullYear()} Subhangi Dhasmana. Built with Next.js.
          </p>
          <div className="footer-links">
            <a href="https://github.com/SUBHANGI-DHASMANA" target="_blank" rel="noopener noreferrer" className="footer-social-link">GitHub</a>
            <span className="footer-divider">/</span>
            <a href="https://linkedin.com/in/subhangidhasmana" target="_blank" rel="noopener noreferrer" className="footer-social-link">LinkedIn</a>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .portfolio-app {
          position: relative;
          z-index: 1;
        }

        /* Navigation Header Styles */
        .nav-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 50;
          transition: all 0.3s ease;
          border-bottom: 1px solid transparent;
        }

        .nav-header.scrolled {
          height: 70px;
          background: rgba(var(--background), 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .nav-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--foreground);
          letter-spacing: -0.05em;
          display: flex;
          align-items: center;
        }

        .logo-dot {
          color: var(--primary);
          animation: blink 1s step-end infinite;
        }

        .desktop-nav {
          display: none;
          align-items: center;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .desktop-nav {
            display: flex;
          }
        }

        .nav-link {
          font-size: 0.95rem;
          color: var(--foreground-secondary);
          transition: color 0.2s ease;
          font-weight: 500;
        }

        .nav-link:hover {
          color: var(--foreground);
        }

        .nav-link.active {
          color: var(--primary);
        }

        .nav-number {
          font-size: 0.8rem;
          color: var(--primary);
          margin-right: 0.25rem;
        }

        /* Mobile menu toggle */
        .mobile-menu-toggle {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 26px;
          height: 18px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
          z-index: 60;
        }

        @media (min-width: 768px) {
          .mobile-menu-toggle {
            display: none;
          }
        }

        .mobile-menu-toggle span {
          width: 100%;
          height: 2px;
          background-color: var(--foreground);
          transition: all 0.3s ease;
          transform-origin: left center;
        }

        .mobile-menu-toggle.open span:nth-child(1) {
          transform: rotate(45deg);
        }

        .mobile-menu-toggle.open span:nth-child(2) {
          width: 0%;
          opacity: 0;
        }

        .mobile-menu-toggle.open span:nth-child(3) {
          transform: rotate(-45deg);
        }

        /* Mobile drawer navigation */
        .mobile-nav-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 280px;
          background: var(--background);
          border-left: 1px solid var(--border);
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
          z-index: 45;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .mobile-nav-drawer.open {
          transform: translateX(0);
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: flex-start;
          padding: 2rem;
        }

        .mobile-nav-link {
          font-size: 1.25rem;
          color: var(--foreground-secondary);
          transition: color 0.2s ease;
          font-weight: 500;
        }

        .mobile-nav-link:hover, .mobile-nav-link.active {
          color: var(--primary);
        }

        /* Contact terminal block styles */
        .contact-terminal {
          max-width: 750px;
          margin: 0 auto;
          padding: 0;
          overflow: hidden;
          box-shadow: 0 20px 40px -25px rgba(0, 0, 0, 0.4);
        }

        .terminal-bar {
          background: rgba(0, 0, 0, 0.2);
          border-bottom: 1px solid var(--border);
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .terminal-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .terminal-dot.red { background-color: #ef4444; }
        .terminal-dot.yellow { background-color: #f59e0b; }
        .terminal-dot.green { background-color: #10b981; }

        .terminal-title {
          font-size: 0.8rem;
          color: var(--foreground-secondary);
          margin-left: 0.5rem;
        }

        .terminal-body {
          padding: 1.5rem;
          font-size: 0.95rem;
          line-height: 1.6;
          background: rgba(0, 0, 0, 0.15);
        }

        .terminal-line {
          margin-bottom: 0.4rem;
        }

        .text-secondary {
          color: var(--secondary);
        }

        .text-success {
          color: var(--accent);
        }

        .text-muted {
          color: var(--foreground-secondary);
          opacity: 0.7;
        }

        .terminal-json {
          padding-left: 1.5rem;
          color: var(--foreground);
          margin-bottom: 0.4rem;
        }

        .json-line {
          padding-left: 1.5rem;
        }

        .json-key {
          color: var(--primary);
        }

        .json-val {
          color: var(--secondary);
        }

        .hover-underline:hover {
          text-decoration: underline;
        }

        /* Footer styles */
        .portfolio-footer {
          border-top: 1px solid var(--border);
          padding: 2.5rem 1.5rem;
          margin-top: 4rem;
          background: rgba(0, 0, 0, 0.1);
        }

        .footer-container {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .footer-container {
            flex-direction: row;
            justify-content: space-between;
          }
        }

        .footer-copyright {
          font-size: 0.85rem;
          color: var(--foreground-secondary);
        }

        .footer-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--foreground-secondary);
        }

        .footer-social-link {
          transition: color 0.2s ease;
        }

        .footer-social-link:hover {
          color: var(--primary);
        }

        .footer-divider {
          opacity: 0.3;
        }
      `}</style>
    </main>
  );
}
