import { useEffect, useState } from "react";
import Icon from "./components/Icon.jsx";
import Navbar from "./components/Navbar.jsx";
import Reveal from "./components/Reveal.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import { formatExperience, getExperience } from "./data/experience.js";
import {
  additionalResumeSkills,
  experiences,
  profile,
  projects,
  skillGroups,
} from "./data/portfolio.js";

function Hero() {
  const [experience, setExperience] = useState(() => formatExperience(getExperience()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setExperience(formatExperience(getExperience()));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="home">
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" /> {profile.company} <span className="eyebrow-divider">/</span>{" "}
              Engineering
            </p>
            <h1>Hi, I&apos;m Santhosh Reddy.</h1>
            <p className="hero-intro">
              I&apos;m a {profile.role.toLowerCase()} at {profile.company}, working on Python
              software for automotive engineering. I&apos;ve also worked with C++ in financial
              technology and on requirements for railway signalling projects.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View my projects <Icon name="arrow" size={16} />
              </a>
              <a
                className="button button-quiet"
                href={profile.resume}
                download
              >
                <Icon name="down" size={16} /> Download resume
              </a>
              <a
                className="button button-quiet"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" size={17} /> Connect on LinkedIn
              </a>
            </div>
            <div className="hero-meta" aria-label="Professional summary">
              <div>
                <span className="meta-number meta-experience" aria-label={experience.long}>
                  {experience.short}
                </span>
                <span className="meta-label">Professional experience</span>
              </div>
              <span className="meta-rule" aria-hidden="true" />
              <div>
                <span className="meta-number">03</span>
                <span className="meta-label">Engineering domains</span>
              </div>
              <span className="meta-rule" aria-hidden="true" />
              <div>
                <span className="meta-number">01</span>
                <span className="meta-label">Company recognition</span>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal className="hero-portrait" delay={120}>
          <img
            src="/santhosh-reddy-transparent.png"
            alt="Santhosh Reddy"
            width="768"
            height="768"
          />
        </Reveal>
      </div>
      <div className="hero-bottom container">
        <span>BASED IN INDIA <i className="hero-bottom-mark" /> SOFTWARE ENGINEERING</span>
        <a href="#about">More about me <Icon name="down" size={14} /></a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container about-layout">
        <Reveal>
          <SectionHeading eyebrow="Introduction" title="About me." />
        </Reveal>
        <Reveal delay={90}>
          <div className="about-copy">
            <p className="about-lead">
              I&apos;m a software engineer with experience in automotive software, financial
              technology, and railway signalling.
            </p>
            <p>
              At Tata Elxsi, I work on the Mercedes-Benz Research and Development India Powertrain
              project. My work includes migrating MATLAB functionality to Python, processing and
              validating automotive measurement data, and resolving integration issues.
            </p>
            <p>
              Before that, I worked on C++ projects in financial technology and helped analyse
              customer requirements for railway signalling proposals.
            </p>
            <div className="about-note">
              <span>My work has involved Python, C++, MATLAB, and requirements analysis.</span>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="container">
        <Reveal>
          <div className="upcoming-card">
            <p className="eyebrow">UPCOMING ASSIGNMENT · JANUARY 2027</p>
            <h3>Model-Based Development</h3>
            <p>I&apos;m expected to work with MATLAB Simulink and C on model-based development.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section section-experience" id="experience">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Career"
            title="Professional experience."
            description="My roles in automotive software, financial technology, and railway signalling."
          />
        </Reveal>
        <div className="timeline">
          {experiences.map((item, index) => (
            <Reveal key={item.company} delay={index * 70}>
              <article className="timeline-item">
                <div className="timeline-marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="experience-card">
                  <div className="experience-top">
                    <div>
                      <p className="experience-type">{item.type}</p>
                      <h3>{item.company}</h3>
                      <p className="experience-role">{item.role}</p>
                    </div>
                    <span className="duration-pill">{item.duration}</span>
                  </div>
                  <p className="experience-summary">{item.summary}</p>
                  <ul className="check-list">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}><Icon name="check" size={15} /> <span>{highlight}</span></li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section section-work" id="work">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="My work"
            title="Selected projects."
            description="An overview of the projects I have contributed to."
          />
        </Reveal>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 80}>
              <article className={`project-card${index === 0 ? " project-featured" : ""}`}>
                <div className="project-topline">
                  <span className="project-number">{project.number}</span>
                  <span className="project-label">{project.label}</span>
                  {index === 0 && <span className="project-current">KEY CONTRIBUTION</span>}
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-details">
                  {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <div className="tag-row">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="recognition-card">
            <div className="recognition-copy">
              <p className="eyebrow">RECOGNITION</p>
              <h3>Recognition for the MATLAB-to-Python migration.</h3>
              <p>
                I received APPLAUSE recognition and a ₹5,000 gift coupon for migrating project
                functionality from MATLAB to Python, helping reduce reliance on MATLAB licences.
              </p>
            </div>
            <span className="recognition-value">₹5,000</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-skills" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="What I work with"
            title="Technical skills."
            description="Languages, tools, and engineering skills from my work and resume."
          />
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 55}>
              <article className="skill-card">
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.detail}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="resume-skills">
            <span className="resume-skills-label">ALSO LISTED IN MY RESUME</span>
            <p>{additionalResumeSkills.join(" · ")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-education" id="education">
      <div className="container education-row">
        <Reveal>
          <div>
            <p className="eyebrow">Academic background</p>
            <h2>Education</h2>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <article className="education-card">
            <span className="education-year">2020</span>
            <div>
              <h3>B.Tech · Electronics and Communication Engineering</h3>
              <p>Sri Chandrasekharendra Saraswathi Viswa Mahavidyalaya (SCSVMV)</p>
            </div>
            <span className="education-mark" aria-hidden="true">ECE</span>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-content">
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s connect.</h2>
              <p className="contact-intro">
                Feel free to get in touch about software engineering, automotive projects, or
                professional opportunities.
              </p>
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                Send me an email <Icon name="arrow" size={16} />
              </a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Icon name="mail" size={17} /> {profile.email}</a>
              <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}><Icon name="phone" size={17} /> {profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={17} /> LinkedIn <Icon name="arrow" size={13} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={17} /> GitHub <Icon name="arrow" size={13} /></a>
              <a className="resume-link" href={profile.resume} download>
                Download my resume <Icon name="down" size={15} />
              </a>
            </div>
            <span className="contact-watermark" aria-hidden="true">SR</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">S</span><span>SR</span>
        </a>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
