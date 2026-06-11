"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Search,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

type ProjectCategory = "All" | "Web" | "AIML" | "UI";

const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

const skills = [
  "Java",
  "Python",
  "React",
  "Spring Boot",
  "SQL",
  "Mongo DB",
  "REST APIs",
  "Git & GitHub",
  "AIML",
];

const projects = [
  {
    title: "Smart Attendance System",
    category: "Web",
    description:
      "An end-to-end management application featuring secure authentication,automated backend workflows and real-time tracking",
    tech: ["Java + Spring boot", "React","REST APIs","SQL"],
  },
  {
  title: "House Price Prediction System",
  category: "AI/ML",
  description:
    "A machine learning application that predicts house prices based on factors such as location, area, number of rooms, and property features using data-driven predictive models.",
  tech: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "NumPy"]
},
  {
    title: "Smart Parking System",
    category: "Web",
    description:
      "A Centralized full-stack utility application built to handle live slot availability tracking,and optimized log routines from database to interface ",
    tech: ["Java + Spring boot", "React","REST APIs","SQL","tailwind CSS"],
  },
];

const categories: ProjectCategory[] = ["All", "Web", "AIML"];

export default function PortfolioPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const searchable = `${project.title} ${project.description} ${project.tech.join(
        " ",
      )}`.toLowerCase();
      return matchesCategory && searchable.includes(query.toLowerCase());
    });
  }, [query, selectedCategory]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessageSent(true);
    event.currentTarget.reset();
  }

  return (
    <main className={darkMode ? "site dark" : "site"}>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Go to home">
          <span>J</span>
        </a>

        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="top-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            aria-label="Toggle dark mode"
            title="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle menu"
            title="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero section" id="home">
        <div className="hero-copy">
          <h2>Jayant Sirurmath</h2>
          <p className="eyebrow">
            <Sparkles size={16} />
            Full-stack Developer and Data Science Enthusiast
          </p>
          <h2>Building clean architecture from database to interface</h2>
          <p>
            I build scalable backend logic and seamless user interfaces, bridging and gap between clean code and impactful data insights
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">
              View Projects <ArrowUpRight size={18} />
            </a>
            <a className="secondary-button" href="/resume.pdf" download>
              <Download size={18} /> Resume
            </a>
          </div>
        </div>
      </section>

      <section className="section about-band" id="about">
        <div className="section-heading">
          <p className="eyebrow">About Me</p>
          <h2>Building  robust architecture with clean execution.</h2>
        </div>
        <p className="about-text">
          I am a full-stack developer specializing in creating end-to-end software solutions and data-driven systems. I focus on architecting robust backends, designing highly responsive user interfaces, and integrating data engineering pipelines to solve complex, real-world problems.
        </p>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Tools I use.</h2>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading row-heading">
          <div>
            <p className="eyebrow">Projects</p>
            <h2>Featured work with filters.</h2>
          </div>
          <div className="search-box">
            <Search size={17} />
            <input
              aria-label="Search projects"
              placeholder="Search projects"
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <div className="filter-tabs" aria-label="Project filters">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "active" : ""}
              type="button"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-topline">
                <span>{project.category}</span>
                <ArrowUpRight size={18} />
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something useful.</h2>
        </div>
        <div className="contact-layout">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input name="name" placeholder="Your name" required />
            <input name="email" type="email" placeholder="Email address" required />
            <textarea name="message" placeholder="Your message" rows={5} required />
            <button className="primary-button" type="submit">
              <Send size={18} /> Send Message
            </button>
            {messageSent && (
              <p className="success-message">
                Message captured for demo. Connect an email API for production.
              </p>
            )}
          </form>

          <div className="contact-links">
            <a href="mailto:jayantsirurmath@gmail.com.com">
              <Mail size={18} /> jayantsirurmath@gmail.com
            </a>
            <a href="https://github.com/jayants19/" target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>Designed by Jayant.</p>
      </footer>
    </main>
  );
}
