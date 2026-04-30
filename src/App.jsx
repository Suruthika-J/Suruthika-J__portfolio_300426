import { useState, useEffect, useRef } from "react";
import {
  FiSun, FiMoon, FiMail, FiGithub, FiLinkedin,
  FiArrowRight, FiMessageSquare, FiX, FiArrowUp,
  FiExternalLink, FiCode, FiDatabase, FiCpu, FiTool,
  FiLayers, FiZap, FiChevronDown, FiAward
} from "react-icons/fi";

// ─── DATA ───────────────────────────────────────────────────────────────────

const SKILLS = [
  { category: "Frontend", icon: <FiLayers />, items: ["HTML", "CSS", "JavaScript", "React"] },
  { category: "Backend", icon: <FiCode />, items: ["Node.js", "Express.js", "Django", "Spring Boot"] },
  { category: "Databases", icon: <FiDatabase />, items: ["MongoDB", "MySQL"] },
  { category: "Languages", icon: <FiCpu />, items: ["C", "C++", "Java", "Python"] },
  { category: "Tools", icon: <FiTool />, items: ["Git", "GitHub", "Docker", "Jenkins", "Figma"] },
  { category: "Concepts", icon: <FiZap />, items: ["REST APIs", "JWT", "OTP", "WebSockets"] },
];

const PROJECTS = [
  {
    id: 1,
    title: "FreshBasket",
    subtitle: "Web Platform for Fair Organic Trade",
    tag: "Full Stack",
    color: "#22c55e",
    description:
      "A comprehensive role-based web platform enabling fair trade between farmers and consumers. Built with a MERN stack, the platform supports Admin, Farmer, Customer, and Delivery Agent roles with distinct dashboards and permissions.",
    highlights: [
      "Role-based system — Admin, Farmer, Customer, Delivery Agent",
      "District-based product filtering for local produce discovery",
      "Multi-farmer order splitting with intelligent routing",
      "Automated delivery agent assignment algorithm",
      "Real-time order tracking via WebSocket integration",
      "Admin analytics dashboard with performance metrics",
      "Integrated AI chatbot for customer support",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "WebSockets", "JWT"],
  },
  {
    id: 2,
    title: "Intelligent Academic Advisor",
    subtitle: "AI-Powered Study Companion",
    tag: "AI / Full Stack",
    color: "#6366f1",
    description:
      "An AI-driven academic platform designed to enhance student productivity and learning outcomes through intelligent recommendations, scheduling, and real-time collaboration.",
    highlights: [
      "AI chatbot for personalized academic guidance",
      "Smart study planner with adaptive scheduling",
      "Notes summarization using NLP pipelines",
      "Live peer chat for collaborative learning",
      "Performance analytics with visual dashboards",
    ],
    stack: ["React", "Python", "Django", "MongoDB", "NLP", "WebSockets"],
  },
  {
    id: 3,
    title: "CampusMart",
    subtitle: "Flutter + Firebase Marketplace",
    tag: "Mobile",
    color: "#f59e0b",
    description:
      "A cross-platform mobile marketplace built for campus communities, enabling students to buy, sell, and trade items seamlessly with real-time messaging and transaction management.",
    highlights: [
      "Real-time chat powered by Firebase Firestore",
      "Item listing with category filtering and search",
      "Transaction history tracking and status updates",
      "Admin management console for moderation",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Firestore"],
  },
  {
    id: 4,
    title: "Course Management System",
    subtitle: "Secure Academic Platform",
    tag: "Backend",
    color: "#ec4899",
    description:
      "A full-featured course management platform with secure role-based authentication, enabling instructors and students to manage academic content efficiently.",
    highlights: [
      "Complete CRUD operations for courses and content",
      "Role-based login — Admin, Instructor, Student",
      "JWT-secured API with session management",
      "Responsive frontend with Spring Boot backend",
    ],
    stack: ["Spring Boot", "Java", "MySQL", "React", "JWT"],
  },
  {
    id: 5,
    title: "AJIO Redesign",
    subtitle: "UI/UX Concept Redesign",
    tag: "UI/UX",
    color: "#14b8a6",
    description:
      "A comprehensive UI/UX redesign of the AJIO fashion e-commerce platform, focused on improving user journey, visual hierarchy, and conversion-oriented design patterns.",
    highlights: [
      "Full UI/UX audit and redesign from scratch",
      "Responsive layouts for all device breakpoints",
      "Interactive Figma prototype with animations",
      "Improved navigation and filter UX patterns",
    ],
    stack: ["Figma", "Prototyping", "Design Systems"],
  },
];

const CERTIFICATIONS = [
  { title: "Cisco Networking", body: "Troubleshooting", icon: <FiTool /> },
  { title: "Infosys", body: "Cryptography", icon: <FiZap /> },
  { title: "Udemy", body: "Master ChatGPT", icon: <FiCpu /> },
  { title: "TCS iON", body: "Data Management", icon: <FiDatabase /> },
  { title: "MongoDB", body: "MongoDB Basics", icon: <FiDatabase /> },
  { title: "NPTEL", body: "Discipline Star", icon: <FiAward /> },
];

// ─── NAVBAR ─────────────────────────────────────────────────────────────────

function Navbar({ theme, toggleTheme, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Projects", "Certifications", "Contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => scrollTo("home")}>
          <span className="logo-bracket">&lt;</span>JS<span className="logo-bracket">/&gt;</span>
        </div>
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {links.map((l) => (
            <li key={l}>
              <button
                className={`nav-link${activeSection === l.toLowerCase() ? " active" : ""}`}
                onClick={() => scrollTo(l.toLowerCase())}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <button className="hamburger" onClick={() => setMenuOpen((p) => !p)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── HOME ───────────────────────────────────────────────────────────────────

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-bg-grid" />
      <div className="home-content animate-in">
        <span className="home-badge">
          <FiZap /> Available for Opportunities
        </span>
        <h1 className="home-name">
          Suruthika J
        </h1>
        <p className="home-title">Aspiring Full Stack Developer</p>
        <p className="home-tagline">
          Building scalable web applications with{" "}
          <span className="accent">MERN</span>, <span className="accent">Flutter</span>, and{" "}
          <span className="accent">AI-driven solutions</span>
        </p>
        <div className="home-actions">
          <button
            className="btn btn-primary"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects <FiArrowRight />
          </button>
          <button
            className="btn btn-outline"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Contact Me <FiMessageSquare />
          </button>
        </div>
        <div className="scroll-hint" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>
          <FiChevronDown />
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ──────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader label="Who I Am" title="About Me" />
        <div className="about-grid">
          <div className="about-card glass">
            <div className="about-avatar">
              <span>SJ</span>
            </div>
            <div className="about-info">
              <h3>Suruthika Jegadeesan</h3>
              <p className="about-role">B.E. Computer Science • 2023–2027</p>
            </div>
          </div>
          <div className="about-text">
            <p>
              I'm a passionate Computer Science student driven by the intersection of elegant code and real-world
              impact. My journey spans full-stack web development, AI-powered application design, and scalable
              backend systems — always with a focus on user experience and performance.
            </p>
            <p>
              Currently pursuing my B.E. in Computer Science (2023–2027), I thrive at turning complex problems
              into clean, scalable solutions. Whether it's a MERN-stack platform, a Flutter mobile app, or an
              AI chatbot — I bring both technical depth and design sensibility to every project.
            </p>
            <div className="about-passions">
              {[
                { icon: <FiCode />, label: "Full Stack Development" },
                { icon: <FiCpu />, label: "AI-Powered Applications" },
                { icon: <FiDatabase />, label: "Scalable Backend Systems" },
              ].map((p) => (
                <div key={p.label} className="passion-chip">
                  {p.icon} {p.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ─────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section id="skills" className="section alt-bg">
      <div className="container">
        <SectionHeader label="Expertise" title="Technical Skills" />
        <div className="skills-grid">
          {SKILLS.map((s) => (
            <div key={s.category} className="skill-card glass">
              <div className="skill-card-header">
                <span className="skill-icon">{s.icon}</span>
                <h4>{s.category}</h4>
              </div>
              <div className="skill-tags">
                {s.items.map((item) => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECT MODAL ───────────────────────────────────────────────────────────

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ "--project-color": project.color }}>
        <button className="modal-close" onClick={onClose}><FiX /></button>
        <div className="modal-header">
          <div className="modal-tag" style={{ background: project.color + "22", color: project.color }}>
            {project.tag}
          </div>
          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-subtitle">{project.subtitle}</p>
        </div>
        <div className="modal-body">
          <p className="modal-desc">{project.description}</p>
          <div className="modal-section">
            <h4>Key Features</h4>
            <ul className="modal-highlights">
              {project.highlights.map((h) => (
                <li key={h}><span className="bullet" style={{ background: project.color }} /> {h}</li>
              ))}
            </ul>
          </div>
          <div className="modal-section">
            <h4>Tech Stack</h4>
            <div className="modal-stack">
              {project.stack.map((s) => (
                <span key={s} className="stack-chip" style={{ borderColor: project.color + "55", color: project.color }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROJECTS ───────────────────────────────────────────────────────────────

function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader label="My Work" title="Featured Projects" />
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="project-card glass"
              onClick={() => setSelected(p)}
              style={{ "--project-color": p.color }}
            >
              <div className="project-card-top">
                <span className="project-tag" style={{ background: p.color + "22", color: p.color }}>
                  {p.tag}
                </span>
                <span className="project-open"><FiExternalLink /></span>
              </div>
              <div className="project-accent-bar" style={{ background: p.color }} />
              <h3 className="project-title">{p.title}</h3>
              <p className="project-subtitle">{p.subtitle}</p>
              <div className="project-stack">
                {p.stack.slice(0, 3).map((s) => (
                  <span key={s} className="mini-chip">{s}</span>
                ))}
                {p.stack.length > 3 && <span className="mini-chip">+{p.stack.length - 3}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────

function Certifications() {
  return (
    <section id="certifications" className="section alt-bg">
      <div className="container">
        <SectionHeader label="Achievements" title="Certifications" />
        <div className="cert-grid">
          {CERTIFICATIONS.map((c) => (
            <div key={c.title + c.body} className="cert-card glass">
              <div className="cert-icon">{c.icon}</div>
              <div>
                <p className="cert-issuer">{c.title}</p>
                <p className="cert-name">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Build WhatsApp message with form details
    const whatsappMessage = `Hi Suruthika! 👋\n\nI'm *${form.name}* (${form.email}).\n\n${form.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const phoneNumber = "917373728111"; // +91 7373728111 (no + sign, no spaces)

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");

    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader label="Get In Touch" title="Contact Me" />
        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-intro">
              I'm currently open to internship opportunities and collaborative projects.
              Whether you have a question or just want to say hi — my inbox is always open!
            </p>
            <div className="contact-links">
              <a href="mailto:suruthikajegadeesan@gmail.com" className="contact-link">
                <FiMail /> suruthikajegadeesan@gmail.com
              </a>
              <a href="https://github.com/Suruthika-J" target="_blank" rel="noreferrer" className="contact-link">
                <FiGithub /> github.com/Suruthika-J
              </a>
              <a href="https://www.linkedin.com/in/suruthika-jegadeesan/" target="_blank" rel="noreferrer" className="contact-link">
                <FiLinkedin /> linkedin.com/in/suruthika-jegadeesan
              </a>
              <a href="https://wa.me/917373728111" target="_blank" rel="noreferrer" className="contact-link">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--accent)", flexShrink: 0 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                +91 7373728111
              </a>
            </div>
          </div>
          <form className="contact-form glass" onSubmit={handleSubmit}>
            {sent && (
              <div className="form-success">
                Opening WhatsApp with your message! ✦
              </div>
            )}
            <div className="form-group">
              <label>Your Name</label>
              <input
                name="name" value={form.name} onChange={handleChange}
                placeholder="e.g. John Doe" required
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="john.doe@gmail.com" required
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message" rows={4} value={form.message} onChange={handleChange}
                placeholder="Tell me about your project or opportunity..." required
              />
            </div>
            <button type="submit" className="btn btn-primary w-full">
              Send via WhatsApp <FiArrowRight />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <span className="logo-bracket">&lt;</span>JS<span className="logo-bracket">/&gt;</span>
        </div>
        <p className="footer-copy">© 2026 Suruthika Jegadeesan. Built with React & ♥</p>
        <div className="footer-socials">
          <a href="mailto:suruthikajegadeesan@gmail.com" aria-label="Email"><FiMail /></a>
          <a href="https://github.com/Suruthika-J" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href="https://www.linkedin.com/in/suruthika-jegadeesan/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href="https://wa.me/917373728111" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function SectionHeader({ label, title }) {
  return (
    <div className="section-header">
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line" />
    </div>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top">
      <FiArrowUp />
    </button>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "certifications", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.45 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Style />
      <Navbar theme={theme} toggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} activeSection={activeSection} />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────

function Style() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

      :root[data-theme="dark"] {
        --bg: #0a0a0f;
        --bg-alt: #0f0f18;
        --surface: #13131e;
        --surface2: #1a1a2e;
        --border: rgba(255,255,255,0.07);
        --text: #f0f0f8;
        --text-muted: #8888aa;
        --accent: #7c6af7;
        --accent2: #c084fc;
        --glass-bg: rgba(19,19,30,0.7);
        --glass-border: rgba(255,255,255,0.06);
        --shadow: 0 8px 40px rgba(0,0,0,0.5);
        --nav-bg: rgba(10,10,15,0.85);
      }
      :root[data-theme="light"] {
        --bg: #f7f7ff;
        --bg-alt: #efeffc;
        --surface: #ffffff;
        --surface2: #f0f0f9;
        --border: rgba(0,0,0,0.07);
        --text: #111128;
        --text-muted: #6b6b8a;
        --accent: #6455e8;
        --accent2: #a855f7;
        --glass-bg: rgba(255,255,255,0.75);
        --glass-border: rgba(0,0,0,0.07);
        --shadow: 0 8px 40px rgba(100,85,232,0.08);
        --nav-bg: rgba(247,247,255,0.88);
      }

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body {
        font-family: 'DM Sans', sans-serif;
        background: var(--bg);
        color: var(--text);
        transition: background 0.4s, color 0.4s;
        overflow-x: hidden;
      }

      /* ── NAVBAR ── */
      .navbar {
        position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
        padding: 1.25rem 2rem;
        transition: all 0.3s;
      }
      .navbar.scrolled {
        background: var(--nav-bg);
        backdrop-filter: blur(20px);
        border-bottom: 1px solid var(--border);
        padding: 0.85rem 2rem;
        box-shadow: 0 4px 24px rgba(0,0,0,0.1);
      }
      .nav-inner {
        max-width: 1200px; margin: 0 auto;
        display: flex; align-items: center; justify-content: space-between;
      }
      .nav-logo {
        font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.4rem;
        cursor: pointer; color: var(--text); user-select: none;
      }
      .logo-bracket { color: var(--accent); }
      .nav-links {
        display: flex; gap: 0.25rem; list-style: none;
      }
      .nav-link {
        background: none; border: none; cursor: pointer;
        font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
        color: var(--text-muted); padding: 0.45rem 0.85rem;
        border-radius: 6px; transition: all 0.2s; font-weight: 500;
      }
      .nav-link:hover, .nav-link.active {
        color: var(--accent); background: var(--surface2);
      }
      .nav-link.active { font-weight: 600; }
      .nav-actions { display: flex; align-items: center; gap: 0.75rem; }
      .theme-toggle {
        background: var(--surface2); border: 1px solid var(--border);
        border-radius: 8px; padding: 0.5rem; cursor: pointer;
        color: var(--text-muted); font-size: 1.1rem;
        display: flex; align-items: center; transition: all 0.2s;
      }
      .theme-toggle:hover { color: var(--accent); border-color: var(--accent); }
      .hamburger {
        display: none; flex-direction: column; gap: 4px;
        background: none; border: none; cursor: pointer; padding: 4px;
      }
      .hamburger span {
        display: block; width: 22px; height: 2px;
        background: var(--text); border-radius: 2px;
        transition: all 0.3s;
      }

      /* ── HOME ── */
      .home-section {
        min-height: 100vh; display: flex; align-items: center; justify-content: center;
        position: relative; overflow: hidden;
        padding: 6rem 2rem 2rem;
      }
      .home-bg-grid {
        position: absolute; inset: 0;
        background-image:
          linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px);
        background-size: 60px 60px;
        -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
        mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
      }
      .home-content {
        max-width: 760px; margin: 0 auto; text-align: center;
        position: relative; z-index: 1;
        width: 100%;
      }
      .home-badge {
        display: inline-flex; align-items: center; gap: 0.5rem;
        background: var(--surface2); border: 1px solid var(--border);
        color: var(--accent); font-size: 0.8rem; font-weight: 600;
        padding: 0.4rem 1rem; border-radius: 100px; margin-bottom: 2rem;
        letter-spacing: 0.04em; text-transform: uppercase;
      }
      .home-name {
        font-family: 'Syne', sans-serif; font-weight: 800;
        font-size: clamp(2.2rem, 7vw, 5rem); line-height: 1.1;
        margin-bottom: 0.75rem; letter-spacing: -0.02em;
        white-space: nowrap;
        color: var(--text);
      }
      .home-title {
        font-family: 'Syne', sans-serif; font-size: 1.15rem;
        color: var(--text-muted); margin-bottom: 1.25rem; font-weight: 600;
        letter-spacing: 0.06em; text-transform: uppercase;
      }
      .home-tagline {
        font-size: 1.05rem; color: var(--text-muted); line-height: 1.7;
        margin-bottom: 2.5rem; max-width: 560px; margin-left: auto; margin-right: auto;
      }
      .accent { color: var(--accent); }
      .home-actions {
        display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;
        margin-bottom: 4rem;
      }
      .btn {
        display: inline-flex; align-items: center; gap: 0.5rem;
        padding: 0.8rem 1.75rem; border-radius: 10px;
        font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 0.95rem;
        cursor: pointer; transition: all 0.25s; border: none; letter-spacing: 0.01em;
      }
      .btn-primary {
        background: var(--accent); color: #fff;
        box-shadow: 0 4px 20px rgba(124,106,247,0.35);
      }
      .btn-primary:hover {
        transform: translateY(-2px); box-shadow: 0 8px 28px rgba(124,106,247,0.5);
        filter: brightness(1.08);
      }
      .btn-outline {
        background: var(--surface2); color: var(--text);
        border: 1px solid var(--border);
      }
      .btn-outline:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
      .w-full { width: 100%; justify-content: center; }
      .scroll-hint {
        position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
        color: var(--text-muted); font-size: 1.5rem; cursor: pointer;
        animation: bounce 2s infinite;
      }
      @keyframes bounce {
        0%,100% { transform: translateX(-50%) translateY(0); }
        50% { transform: translateX(-50%) translateY(8px); }
      }
      .animate-in {
        animation: fadeUp 0.8s cubic-bezier(.22,.68,0,1.2) both;
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }

      /* ── SECTIONS ── */
      .section { padding: 6rem 2rem; }
      .alt-bg { background: var(--bg-alt); }
      .container { max-width: 1200px; margin: 0 auto; }
      .section-header { text-align: center; margin-bottom: 3.5rem; }
      .section-label {
        font-size: 0.78rem; font-weight: 700; letter-spacing: 0.12em;
        text-transform: uppercase; color: var(--accent);
        margin-bottom: 0.6rem; display: block;
      }
      .section-title {
        font-family: 'Syne', sans-serif; font-weight: 800;
        font-size: clamp(1.8rem, 4vw, 2.6rem); color: var(--text);
        letter-spacing: -0.02em; margin-bottom: 1rem;
      }
      .section-line {
        width: 48px; height: 3px; background: var(--accent);
        border-radius: 3px; margin: 0 auto;
      }
      .glass {
        background: var(--glass-bg); backdrop-filter: blur(12px);
        border: 1px solid var(--glass-border);
        box-shadow: var(--shadow);
      }

      /* ── ABOUT ── */
      .about-grid {
        display: grid; grid-template-columns: 280px 1fr; gap: 2.5rem;
        align-items: start;
      }
      .about-card {
        border-radius: 20px; padding: 2rem;
        display: flex; flex-direction: column; align-items: center;
        gap: 1.25rem; text-align: center;
      }
      .about-avatar {
        width: 90px; height: 90px; border-radius: 50%;
        background: linear-gradient(135deg, var(--accent), var(--accent2));
        display: flex; align-items: center; justify-content: center;
        font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.4rem;
        color: #fff; letter-spacing: 0.02em;
      }
      .about-info h3 {
        font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.1rem;
      }
      .about-role { font-size: 0.85rem; color: var(--accent); margin-top: 0.25rem; font-weight: 500; }
      .about-text { display: flex; flex-direction: column; gap: 1rem; }
      .about-text p { color: var(--text-muted); line-height: 1.8; font-size: 0.98rem; }
      .about-passions {
        display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.5rem;
      }
      .passion-chip {
        display: inline-flex; align-items: center; gap: 0.45rem;
        background: var(--surface2); border: 1px solid var(--border);
        color: var(--text); font-size: 0.82rem; font-weight: 500;
        padding: 0.4rem 0.85rem; border-radius: 8px;
      }

      /* ── SKILLS ── */
      .skills-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1.25rem;
      }
      .skill-card {
        border-radius: 16px; padding: 1.5rem; transition: transform 0.2s, box-shadow 0.2s;
      }
      .skill-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(124,106,247,0.15); }
      .skill-card-header {
        display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;
      }
      .skill-icon {
        font-size: 1.2rem; color: var(--accent);
        background: var(--surface2); border: 1px solid var(--border);
        width: 36px; height: 36px; border-radius: 8px;
        display: flex; align-items: center; justify-content: center;
      }
      .skill-card-header h4 {
        font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem;
        color: var(--text);
      }
      .skill-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
      .skill-tag {
        background: var(--surface2); color: var(--text-muted); font-size: 0.8rem;
        padding: 0.3rem 0.7rem; border-radius: 6px; border: 1px solid var(--border);
        font-weight: 500; transition: all 0.2s;
      }
      .skill-tag:hover { color: var(--accent); border-color: var(--accent); }

      /* ── PROJECTS ── */
      .projects-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 1.5rem;
      }
      .project-card {
        border-radius: 18px; padding: 1.75rem; cursor: pointer;
        transition: transform 0.25s, box-shadow 0.25s;
        position: relative; overflow: hidden;
      }
      .project-card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.2); }
      .project-card:hover .project-open { opacity: 1; transform: translate(0,0); }
      .project-card-top {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 1.2rem;
      }
      .project-tag {
        font-size: 0.72rem; font-weight: 700; letter-spacing: 0.06em;
        text-transform: uppercase; padding: 0.3rem 0.7rem; border-radius: 6px;
      }
      .project-open {
        font-size: 1rem; color: var(--text-muted);
        opacity: 0; transform: translate(-4px, 4px); transition: all 0.25s;
      }
      .project-accent-bar {
        height: 3px; width: 36px; border-radius: 3px; margin-bottom: 1rem;
      }
      .project-title {
        font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.15rem;
        margin-bottom: 0.35rem;
      }
      .project-subtitle { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem; }
      .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; }
      .mini-chip {
        font-size: 0.72rem; background: var(--surface2);
        color: var(--text-muted); padding: 0.2rem 0.55rem;
        border-radius: 5px; border: 1px solid var(--border);
      }

      /* ── MODAL ── */
      .modal-overlay {
        position: fixed; inset: 0; z-index: 2000;
        background: rgba(0,0,0,0.65); backdrop-filter: blur(6px);
        display: flex; align-items: center; justify-content: center;
        padding: 1.5rem;
        animation: fadeIn 0.2s ease both;
      }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      .modal-box {
        background: var(--surface); border: 1px solid var(--glass-border);
        border-radius: 24px; max-width: 640px; width: 100%;
        max-height: 88vh; overflow-y: auto;
        animation: slideUp 0.3s cubic-bezier(.22,.68,0,1.2) both;
        position: relative;
      }
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(40px) scale(0.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .modal-close {
        position: absolute; top: 1.25rem; right: 1.25rem;
        background: var(--surface2); border: 1px solid var(--border);
        border-radius: 8px; width: 36px; height: 36px;
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; color: var(--text-muted); font-size: 1rem;
        transition: all 0.2s; z-index: 1;
      }
      .modal-close:hover { color: #ef4444; border-color: #ef4444; }
      .modal-header {
        padding: 2rem 2rem 0;
        border-bottom: 1px solid var(--border); padding-bottom: 1.5rem; margin-bottom: 1.5rem;
      }
      .modal-tag {
        display: inline-block; font-size: 0.72rem; font-weight: 700;
        letter-spacing: 0.08em; text-transform: uppercase;
        padding: 0.3rem 0.7rem; border-radius: 6px; margin-bottom: 0.85rem;
      }
      .modal-title {
        font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.6rem;
        letter-spacing: -0.02em; margin-bottom: 0.35rem;
        color: var(--project-color);
      }
      .modal-subtitle { color: var(--text-muted); font-size: 0.9rem; }
      .modal-body { padding: 0 2rem 2rem; display: flex; flex-direction: column; gap: 1.5rem; }
      .modal-desc { color: var(--text-muted); line-height: 1.8; font-size: 0.95rem; }
      .modal-section h4 {
        font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.85rem;
        letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-muted);
        margin-bottom: 0.85rem;
      }
      .modal-highlights { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; }
      .modal-highlights li {
        display: flex; align-items: flex-start; gap: 0.65rem;
        font-size: 0.9rem; color: var(--text); line-height: 1.6;
      }
      .bullet {
        width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-top: 7px;
      }
      .modal-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; }
      .stack-chip {
        font-size: 0.8rem; font-weight: 600; padding: 0.35rem 0.8rem;
        border-radius: 8px; border: 1.5px solid; background: transparent;
      }

      /* ── CERTIFICATIONS ── */
      .cert-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 1.25rem;
      }
      .cert-card {
        border-radius: 16px; padding: 1.25rem 1.5rem;
        display: flex; align-items: center; gap: 1rem;
        transition: transform 0.2s;
      }
      .cert-card:hover { transform: translateY(-4px); }
      .cert-icon {
        font-size: 1.25rem; color: var(--accent);
        background: var(--surface2); border: 1px solid var(--border);
        width: 44px; height: 44px; border-radius: 10px; flex-shrink: 0;
        display: flex; align-items: center; justify-content: center;
      }
      .cert-issuer { font-size: 0.78rem; color: var(--accent); font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; }
      .cert-name { font-size: 0.9rem; font-weight: 600; color: var(--text); margin-top: 0.2rem; }

      /* ── CONTACT ── */
      .contact-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;
        align-items: start;
      }
      .contact-intro { color: var(--text-muted); line-height: 1.8; margin-bottom: 2rem; font-size: 0.98rem; }
      .contact-links { display: flex; flex-direction: column; gap: 1rem; }
      .contact-link {
        display: flex; align-items: center; gap: 0.75rem;
        color: var(--text-muted); text-decoration: none; font-size: 0.9rem;
        padding: 0.85rem 1.25rem; border-radius: 12px;
        border: 1px solid var(--border); background: var(--surface2);
        transition: all 0.2s; font-weight: 500;
      }
      .contact-link svg { font-size: 1.1rem; color: var(--accent); flex-shrink: 0; }
      .contact-link:hover { border-color: var(--accent); color: var(--text); transform: translateX(4px); }
      .contact-form {
        border-radius: 20px; padding: 2rem;
        display: flex; flex-direction: column; gap: 1.25rem;
      }
      .form-group { display: flex; flex-direction: column; gap: 0.45rem; }
      .form-group label { font-size: 0.82rem; font-weight: 600; color: var(--text-muted); letter-spacing: 0.04em; }
      .form-group input, .form-group textarea {
        background: var(--surface2); border: 1px solid var(--border);
        border-radius: 10px; padding: 0.75rem 1rem;
        color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
        outline: none; transition: border-color 0.2s; resize: none;
      }
      .form-group input:focus, .form-group textarea:focus { border-color: var(--accent); }
      .form-group input::placeholder, .form-group textarea::placeholder { color: var(--text-muted); }
      .form-success {
        background: #22c55e18; border: 1px solid #22c55e44; color: #22c55e;
        border-radius: 10px; padding: 0.75rem 1rem; font-size: 0.875rem; font-weight: 500;
      }

      /* ── FOOTER ── */
      .footer {
        border-top: 1px solid var(--border); padding: 2rem;
        background: var(--bg);
      }
      .footer-inner {
        max-width: 1200px; margin: 0 auto;
        display: flex; align-items: center; justify-content: space-between;
        flex-wrap: wrap; gap: 1rem;
      }
      .footer-copy { font-size: 0.85rem; color: var(--text-muted); }
      .footer-socials { display: flex; gap: 0.75rem; }
      .footer-socials a {
        color: var(--text-muted); font-size: 1.15rem;
        width: 36px; height: 36px; border-radius: 8px;
        background: var(--surface2); border: 1px solid var(--border);
        display: flex; align-items: center; justify-content: center;
        transition: all 0.2s; text-decoration: none;
      }
      .footer-socials a:hover { color: var(--accent); border-color: var(--accent); }

      /* ── SCROLL TO TOP ── */
      .scroll-top {
        position: fixed; bottom: 2rem; right: 2rem; z-index: 900;
        background: var(--accent); color: #fff;
        width: 44px; height: 44px; border-radius: 12px;
        border: none; cursor: pointer; font-size: 1.1rem;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 20px rgba(124,106,247,0.4);
        transition: all 0.2s;
      }
      .scroll-top:hover { transform: translateY(-3px); box-shadow: 0 8px 30px rgba(124,106,247,0.55); }

      /* ── RESPONSIVE ── */
      @media (max-width: 900px) {
        .about-grid { grid-template-columns: 1fr; }
        .about-card { flex-direction: row; text-align: left; }
        .contact-grid { grid-template-columns: 1fr; }
      }
      @media (max-width: 700px) {
        .nav-links {
          display: none; position: fixed; top: 0; left: 0; right: 0;
          flex-direction: column; background: var(--surface);
          border-bottom: 1px solid var(--border);
          padding: 5rem 1.5rem 2rem; gap: 0.25rem;
        }
        .nav-links.open { display: flex; }
        .hamburger { display: flex; }
        .nav-link { text-align: left; padding: 0.75rem 1rem; width: 100%; border-radius: 8px; }
        .home-section { padding: 0 1.25rem; }
        .section { padding: 4rem 1.25rem; }
        .about-card { flex-direction: column; text-align: center; }
        .contact-grid { grid-template-columns: 1fr; }
        .footer-inner { flex-direction: column; align-items: center; text-align: center; }
        .modal-header { padding: 1.5rem 1.5rem 0; }
        .modal-body { padding: 0 1.5rem 1.5rem; }
      }
      @media (max-width: 480px) {
        .home-actions { flex-direction: column; align-items: center; }
        .btn { width: 100%; justify-content: center; }
        .projects-grid { grid-template-columns: 1fr; }
        .skills-grid { grid-template-columns: 1fr; }
        .cert-grid { grid-template-columns: 1fr; }
      }
    `}</style>
  );
}