
import { useState } from "react";
import { ArrowDown, ArrowUpRight, BarChart3, BrainCircuit, CheckCircle2, Code2, Database, Mail, Menu, Workflow, X } from "lucide-react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "The Avantage",
    type: "Education Management SaaS",
    status: "Completed Project",
    description:
      "A comprehensive education management SaaS concept, supported by a detailed product strategy, system architecture, role-based dashboards and an 11-section product requirements document.",
    tags: ["Product Strategy", "System Architecture", "PRD", "SaaS"],
    icon: BarChart3,
  },
  {
    number: "02",
    name: "Pakistan Government Jobs Alert System",
    type: "Workflow Automation",
    status: "Published Workflow",
    description:
      "An n8n automation workflow designed to collect government job updates from multiple Pakistani recruitment sources and organize scheduled email alerts.",
    tags: ["n8n", "Automation", "Workflow Design"],
    icon: Workflow,
  },
  {
    number: "03",
    name: "Student Marks Processing Automation",
    type: "Automation Project",
    status: "Completed",
    description:
      "A workflow automation project focused on simplifying student marks processing and reducing repetitive manual work.",
    tags: ["n8n", "Education", "Process Automation"],
    icon: Database,
  },
  {
    number: "04",
    name: "SkillStart PK",
    type: "Website Development",
    status: "Deployed Website",
    description:
      "A professional website project created as part of a practical web development assignment.",
    tags: ["Web Development", "UI Design", "Netlify"],
    icon: Code2,
    link: "https://roaring-banoffee-beea46.netlify.app/",
  },
  {
    number: "05",
    name: "SafeChild PK",
    type: "AI Concept Project",
    status: "Academic Project",
    description:
      "An academic concept exploring how artificial intelligence can support child safety through technology-driven ideas.",
    tags: ["Artificial Intelligence", "Research", "AI Concepts"],
    icon: BrainCircuit,
  },
  {
    number: "06",
    name: "Modern Eco-Friendly Smart House",
    type: "3D Modelling",
    status: "Completed Assignment",
    description:
      "A 3D smart-house modelling assignment created in Blender, with project files and a rendered output.",
    tags: ["Blender", "3D Modelling", "Visualization"],
    icon: Code2,
  },
  {
    number: "07",
    name: "NutriBox",
    type: "Brand Concept",
    status: "Concept Project",
    description:
      "A healthy snack-box brand concept developed around balanced positioning and an accessible proposed price point.",
    tags: ["Brand Strategy", "AI Coursework", "Business Concept"],
    icon: BrainCircuit,
  },
];
const skillGroups = [
  {
    title: "Data Analytics",
    icon: BarChart3,
    skills: ["Data Analysis", "Data Processing", "Microsoft Excel", "SQL", "Power BI"],
  },
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    skills: ["AI Concepts", "AI Applications", "AI Research"],
  },
  {
    title: "Automation",
    icon: Workflow,
    skills: ["n8n", "Workflow Design", "Process Automation"],
  },
  {
    title: "Technology",
    icon: Code2,
    skills: ["Web Development", "Blender", "Problem Solving"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">TF</span>
          <span>Tehreem Fatima<span className="brand-dot">.</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Projects", "Education", "Certifications", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's Connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              OPEN TO LEARNING & OPPORTUNITIES
            </div>

            <p className="hero-intro">Hello, I'm</p>
            <h1>Tehreem <span>Fatima.</span></h1>
            <h2>Aspiring Data Analyst</h2>

            <p className="hero-description">
              BS Computer Science Graduate <span className="separator">|</span>
              AI & Automation Enthusiast
            </p>

            <p className="hero-summary">
              I explore data, AI and automation to transform ideas into
              meaningful digital solutions. Passionate about learning,
              analyzing and solving real-world problems through technology.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Work <ArrowUpRight size={17} />
              </a>
              <a className="button button-secondary" href="#contact">
                Get in Touch <Mail size={17} />
              </a>
            </div>

            <a className="scroll-hint" href="#about">
              <ArrowDown size={15} /> Scroll to explore
            </a>
          </div>

          <div className="hero-visual" aria-label="TF personal monogram">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="monogram-card">
              <span className="monogram">TF</span>
              <span className="monogram-caption">DATA · AI · TECHNOLOGY</span>
            </div>
            <div className="floating-chip chip-top">
              <BarChart3 size={17} /> Data Analytics
            </div>
            <div className="floating-chip chip-bottom">
              <Workflow size={17} /> Automation
            </div>
            <span className="visual-spark spark-one">✳</span>
            <span className="visual-spark spark-two">✦</span>
          </div>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading">
            <p className="section-kicker">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p>
                I'm Tehreem Fatima, a Computer Science graduate with a strong
                interest in Data Analytics, Artificial Intelligence and
                Automation.
              </p>
              <p>
                I enjoy working on projects that combine analytical thinking,
                technology and practical problem-solving. Through academic
                and independent projects, I've explored data processing,
                workflow automation, website development, AI concepts and 3D
                modelling.
              </p>
              <p>
                My primary career direction is Data Analytics. I'm continuously
                developing my technical skills and building projects that
                demonstrate my ability to learn, analyze and create useful
                solutions.
              </p>
            </div>

            <div className="about-highlight">
              <span className="highlight-icon"><BarChart3 size={25} /></span>
              <p className="highlight-label">MY CAREER FOCUS</p>
              <h3>Turning information into meaningful insights.</h3>
              <p>
                Exploring the intersection of data, technology and intelligent
                solutions.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading">
            <p className="section-kicker">WHAT I WORK WITH</p>
            <h2>Skills & <span>Interests</span></h2>
            <p className="section-description">
              A growing toolkit across analytics, AI, automation and technology.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-icon"><Icon size={22} /></div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading">
            <p className="section-kicker">SELECTED WORK</p>
            <h2>Projects & <span>Experience</span></h2>
            <p className="section-description">
              Practical explorations, academic work and independent projects.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-icon"><Icon size={21} /></span>
                  </div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <span className="project-status">
                    <CheckCircle2 size={13} /> {project.status}
                  </span>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  {project.link && (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit Website <ArrowUpRight size={16} />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <div className="section-heading">
            <p className="section-kicker">MY LEARNING JOURNEY</p>
            <h2>Education & <span>Development</span></h2>
          </div>

          <div className="education-card">
            <div className="education-icon"><Code2 size={23} /></div>
            <div>
              <p className="education-label">ACADEMIC BACKGROUND</p>
              <h3>BS Computer Science</h3>
              <p className="education-note">
                Computer Science Graduate
              </p>
              <p className="education-detail">
                University name and graduation year can be added after verification.
              </p>
            </div>
          </div>

          <div className="learning-panel">
            <p className="section-kicker">CURRENT DIRECTION</p>
            <h3>Currently focused on growing in Data Analytics.</h3>
            <p>
              Building a stronger foundation in analytical tools, working with
              data and developing practical, portfolio-ready case studies.
            </p>
            <div className="learning-tags">
              <span>Excel</span><span>SQL</span><span>Power BI</span>
              <span>Data Visualization</span>
            </div>
          </div>
        </section>
<section className="section-wrap certifications-section" id="certifications">
  <div className="section-heading">
    <p className="section-kicker">COURSES & CERTIFICATIONS</p>
    <h2>Learning & <span>Certifications</span></h2>
    <p className="section-description">
      Courses and learning experiences supporting my professional development.
    </p>
  </div>

  <div className="certification-card">
    <div className="education-icon">
      <CheckCircle2 size={23} />
    </div>
    <div className="certification-content">
      <p className="education-label">NAVTTC COURSE</p>
      <h3>AI for Everyone</h3>
      <p className="education-note">
        Course Completed
      </p>
      <span className="certificate-status">
        Certificate Awaited
      </span>
      <p className="education-detail">
        Completed the AI for Everyone course. Certificate issuance is currently awaited.
      </p>
    </div>
  </div>
</section>
<section className="contact-section" id="contact">
  <div className="section-wrap contact-inner">
    <p className="section-kicker">LET'S CONNECT</p>

    <h2>
      Have an opportunity or
      <br />
      <span>an idea to discuss?</span>
    </h2>

    <p>
      I'm always interested in learning, collaborating and connecting
      with people working in data and technology.
    </p>

    <div className="contact-links">
      <a
        className="contact-link"
        href="mailto:tehifatima274@gmail.com"
      >
        <Mail size={19} />
        <span>Email Me</span>
        <ArrowUpRight size={17} />
      </a>

      <a
        className="contact-link"
        href="https://www.linkedin.com/in/tehreem-fatima-0376a143b"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ArrowUpRight size={19} />
        <span>LinkedIn Profile</span>
        <ArrowUpRight size={17} />
      </a>

      <a
        className="contact-link"
        href="https://github.com/bytewithtehi"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Code2 size={19} />
        <span>GitHub Profile</span>
        <ArrowUpRight size={17} />
      </a>
    </div>
  </div>
</section>

      </main>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">TF</span>
          <span>Tehreem Fatima<span className="brand-dot">.</span></span>
        </a>
        <p>Designed with purpose. Built with curiosity.</p>
        <a className="back-top" href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
