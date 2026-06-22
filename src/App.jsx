import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import "./App.css";

const NAV_SECTIONS = ["about", "skills", "projects", "experience", "achievements", "education"];

function App() {
  const [isVisible, setIsVisible] = useState({});
  const [active, setActive] = useState("");
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({ ...prev, [entry.target.id]: entry.isIntersecting }));
          if (entry.isIntersecting && NAV_SECTIONS.includes(entry.target.id)) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    document.querySelectorAll(".section").forEach((section) => observerRef.current.observe(section));
    return () => observerRef.current.disconnect();
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  const reveal = (id) => ({
    variants: fadeUp,
    initial: "hidden",
    animate: isVisible[id] ? "visible" : "hidden",
    transition: { duration: 0.5, ease: "easeOut" },
  });

  return (
    <div className="app">
      {/* ---------------- Top nav ---------------- */}
      <nav className="topnav">
        <div className="topnav-inner">
          <span className="brand">pradeep<span className="brand-dot">.</span>dev</span>
          <div className="nav-links">
            <a href="#about" className={active === "about" ? "active" : ""}>about</a>
            <a href="#skills" className={active === "skills" ? "active" : ""}>skills</a>
            <a href="#projects" className={active === "projects" ? "active" : ""}>projects</a>
            <a href="#experience" className={active === "experience" ? "active" : ""}>experience</a>
            <a href="#achievements" className={active === "achievements" ? "active" : ""}>achievements</a>
            <a href="#education" className={active === "education" ? "active" : ""}>education</a>
          </div>
          <a href="/resume.pdf" download className="nav-resume">resume.pdf</a>
        </div>
      </nav>

      {/* ---------------- Hero ---------------- */}
      <header className="hero">
        <div className="shell">
          <div className="hero-grid">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="hero-eyebrow">
                <span className="method">GET</span>/engineers/pradeep-venkatachalam
              </div>
              <h1 className="hero-name">Pradeep Venkatachalam</h1>
              <p className="hero-role">
                Software Engineer building backend systems with{" "}
                <span className="typewriter-wrap">
                  <Typewriter
                    words={["Java", "Spring Boot", "REST APIs", "Microservices", "AWS + Docker"]}
                    loop
                    cursor
                    cursorStyle="_"
                    typeSpeed={55}
                    deleteSpeed={30}
                    delaySpeed={1500}
                  />
                </span>
              </p>

              <div className="json-panel">
                <div>{"{"}</div>
                <div>&nbsp;&nbsp;<span className="jk">"role"</span><span className="jp">:</span> <span className="jv">"Software Engineer"</span>,</div>
                <div>&nbsp;&nbsp;<span className="jk">"focus"</span><span className="jp">:</span> <span className="jv">"Java / Spring Boot / Cloud"</span>,</div>
                <div>&nbsp;&nbsp;<span className="jk">"location"</span><span className="jp">:</span> <span className="jv">"Trichy, Tamil Nadu, IN"</span>,</div>
                <div>&nbsp;&nbsp;<span className="jk">"open_to"</span><span className="jp">:</span> <span className="jv">"GCC / Product Engineering"</span></div>
                <div>{"}"}</div>
              </div>

              <div className="hero-actions">
                <a href="/resume.pdf" download className="btn-primary">&#8595; Download resume</a>
                <div className="social-row">
                  <a href="https://linkedin.com/in/pradeep-venkatachalam" target="_blank" rel="noreferrer">LinkedIn</a>
                  <span>&middot;</span>
                  <a href="https://github.com/Pradeep-venkatachalam" target="_blank" rel="noreferrer">GitHub</a>
                  <span>&middot;</span>
                  <a href="https://leetcode.com/u/pradeep_venkatachalam/" target="_blank" rel="noreferrer">LeetCode</a>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-photo-frame"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="photo-card">
                <img src="/profile.jpg" alt="Pradeep Venkatachalam" />
              </div>
              <div className="photo-status">
                <span className="dot-pulse" />
                available for opportunities
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* ---------------- About ---------------- */}
      <motion.section id="about" className="section" {...reveal("about")}>
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="route"><span className="method">GET</span>/about</div>
              <h2 className="section-title">Summary</h2>
            </div>
            <span className="status-badge">200 OK</span>
          </div>
          <p className="about-text">
            Computer Science undergraduate (Class of 2027) building backend systems with{" "}
            <span className="hl">Java</span>, <span className="hl">Spring Boot</span>, and{" "}
            <span className="hl">REST APIs</span>. Comfortable across the stack &mdash; designing secure
            CRUD APIs, optimizing MySQL queries, and containerizing services for deployment on AWS.
            Currently looking for a Software Engineer role at a Global Capability Center, where clean
            architecture matters as much as shipping fast.
          </p>
        </div>
      </motion.section>

      {/* ---------------- Skills ---------------- */}
      <motion.section id="skills" className="section" {...reveal("skills")}>
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="route"><span className="method">GET</span>/skills</div>
              <h2 className="section-title">Technical skills</h2>
            </div>
            <span className="status-badge">200 OK</span>
          </div>
          <div className="skills-grid">
            <div className="skill-cell">
              <h4>Languages</h4>
              <div className="chip-row"><span className="chip">Java</span><span className="chip">SQL</span></div>
            </div>
            <div className="skill-cell">
              <h4>Backend development</h4>
              <div className="chip-row">
                <span className="chip">Spring Boot</span><span className="chip">REST APIs</span>
                <span className="chip">Hibernate</span><span className="chip">JPA</span>
                <span className="chip">MVC Architecture</span><span className="chip">Microservices</span>
              </div>
            </div>
            <div className="skill-cell">
              <h4>Database</h4>
              <div className="chip-row">
                <span className="chip">MySQL</span><span className="chip">CRUD</span>
                <span className="chip">Joins</span><span className="chip">Query Optimization</span>
              </div>
            </div>
            <div className="skill-cell">
              <h4>Cloud &amp; DevOps</h4>
              <div className="chip-row">
                <span className="chip">AWS EC2</span><span className="chip">AWS RDS</span>
                <span className="chip">Docker</span><span className="chip">CI/CD</span>
              </div>
            </div>
            <div className="skill-cell">
              <h4>CS fundamentals</h4>
              <div className="chip-row">
                <span className="chip">DSA</span><span className="chip">OOP</span>
                <span className="chip">DBMS</span><span className="chip">Operating Systems</span>
                <span className="chip">Computer Networks</span>
              </div>
            </div>
            <div className="skill-cell">
              <h4>Tools</h4>
              <div className="chip-row">
                <span className="chip">Git</span><span className="chip">IntelliJ IDEA</span><span className="chip">VS Code</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ---------------- Projects ---------------- */}
      <motion.section id="projects" className="section" {...reveal("projects")}>
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="route"><span className="method">GET</span>/projects</div>
              <h2 className="section-title">Projects</h2>
            </div>
            <span className="status-badge">200 OK</span>
          </div>

          <motion.div className="project-card" whileHover={{ y: -3 }} transition={{ duration: 0.15 }}>
            <div className="project-route"><span className="method post">POST</span>/projects/hospital-management-system</div>
            <h3 className="project-title">Hospital Management System</h3>
            <div className="chip-row">
              <span className="chip">Java</span><span className="chip">Spring Boot</span><span className="chip">REST APIs</span>
              <span className="chip">MySQL</span><span className="chip">Hibernate</span><span className="chip">JPA</span>
            </div>
            <ul className="bullet-list">
              <li>End-to-end backend for patient, doctor, appointment, and medical-record workflows.</li>
              <li><strong>15+ RESTful APIs</strong> for scheduling and patient management, built on MVC and OOP principles.</li>
              <li>Query and entity-relationship tuning cut response time by <strong>~25%</strong> and reduced data redundancy.</li>
            </ul>
          </motion.div>

          <motion.div className="project-card" whileHover={{ y: -3 }} transition={{ duration: 0.15 }}>
            <div className="project-route"><span className="method post">POST</span>/projects/attendance-management-system</div>
            <h3 className="project-title">Attendance Management System</h3>
            <div className="chip-row">
              <span className="chip">Java</span><span className="chip">Spring Boot</span><span className="chip">REST APIs</span>
              <span className="chip">MySQL</span><span className="chip">Hibernate</span><span className="chip">JPA</span>
            </div>
            <ul className="bullet-list">
              <li>RESTful attendance tracker covering <strong>1,000+ student records</strong> across student, teacher, and attendance modules.</li>
              <li><strong>10+ secure CRUD APIs</strong>, with MySQL and Hibernate/JPA for fast, reliable data access.</li>
              <li>Automated manual workflows, cutting attendance processing effort by <strong>~40%</strong>.</li>
            </ul>
          </motion.div>

          <div className="deploy-strip">
            <div className="project-route" style={{ marginBottom: 0 }}>
              <span className="method post">POST</span>/infrastructure/deploy
            </div>
            <p>
              Containerized both systems with Docker and deployed on AWS (EC2 + RDS) &mdash; hands-on with
              server setup, container architecture, and scaling backend services.
            </p>
          </div>
        </div>
      </motion.section>

      {/* ---------------- Experience ---------------- */}
      <motion.section id="experience" className="section" {...reveal("experience")}>
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="route"><span className="method">GET</span>/experience</div>
              <h2 className="section-title">Experience</h2>
            </div>
            <span className="status-badge">200 OK</span>
          </div>
          <div className="exp-card">
            <div className="exp-role">Java Developer Intern</div>
            <div className="exp-company">VIWISE TECH Softwares</div>
            <ul className="bullet-list">
              <li>Built Java applications using Core Java, Collections, and OOP principles.</li>
              <li>Solved <strong>100+ algorithmic problems</strong> &mdash; arrays, strings, recursion, exception handling.</li>
              <li>Debugged and optimized application modules for maintainability alongside the dev team.</li>
              <li>Practiced clean-code and software-design fundamentals on real handoffs.</li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* ---------------- Achievements ---------------- */}
      <motion.section id="achievements" className="section" {...reveal("achievements")}>
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="route"><span className="method">GET</span>/achievements</div>
              <h2 className="section-title">Achievements</h2>
            </div>
            <span className="status-badge">200 OK</span>
          </div>
          <div className="achv-list">
            <div className="achv-item">
              <span className="achv-marker">WIN</span>
              <p><strong>Coding Battle, Technical Symposium</strong> &mdash; solved problems fastest under live contest constraints.</p>
            </div>
            <div className="achv-item">
              <span className="achv-marker">150+</span>
              <p><strong>LeetCode &amp; HackerRank</strong> &mdash; consistent practice in DSA, Java, time-complexity analysis, and code optimization.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ---------------- Education ---------------- */}
      <motion.section id="education" className="section" {...reveal("education")}>
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="route"><span className="method">GET</span>/education</div>
              <h2 className="section-title">Education</h2>
            </div>
            <span className="status-badge">200 OK</span>
          </div>
          <div className="record-list">
            <div className="record-row">
              <div className="record-main">
                <strong>B.E. Computer Science and Engineering</strong>
                <span>JJ College of Engineering and Technology, Trichy &middot; Expected 2027</span>
              </div>
              <span className="record-meta">CGPA 8.1 / 10</span>
            </div>
            <div className="record-row">
              <div className="record-main">
                <strong>Higher Secondary (HSC)</strong>
                <span>St. Xavier&rsquo;s Higher Secondary School, Nagapattinam</span>
              </div>
              <span className="record-meta">73%</span>
            </div>
            <div className="record-row">
              <div className="record-main">
                <strong>SSLC (10th)</strong>
                <span>Sai Ram Metric Higher Secondary School, Thiruthuraipoondi</span>
              </div>
              <span className="record-meta">75%</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ---------------- Certifications & Languages ---------------- */}
      <motion.section id="certifications" className="section" {...reveal("certifications")}>
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="route"><span className="method">GET</span>/certifications</div>
              <h2 className="section-title">Certifications &amp; languages</h2>
            </div>
            <span className="status-badge">200 OK</span>
          </div>
          <ul className="simple-list">
            <li>Java Programming Certification</li>
            <li>Data Structures Certification</li>
            <li><strong>Languages:</strong> English, Tamil</li>
          </ul>
        </div>
      </motion.section>

      {/* ---------------- Footer ---------------- */}
      <footer className="footer">
        <div className="footer-inner">
          <span>&copy; 2026 Pradeep Venkatachalam &middot; status: 200 OK</span>
          <a href="#about">back to top &#8593;</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
