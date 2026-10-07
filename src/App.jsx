{/* ---------------- Projects ---------------- */}
<motion.section id="projects" className="section" {...reveal("projects")}>
  <div className="shell">
    <div className="section-head">
      <div>
        <div className="route">
          <span className="method">GET</span>/projects
        </div>
        <h2 className="section-title">Projects</h2>
      </div>
      <span className="status-badge">200 OK</span>
    </div>

    {/* ProjectRadar AI */}
    <motion.div
      className="project-card"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.15 }}
    >
      <div className="project-route">
        <span className="method post">POST</span>/projects/projectradar-ai
      </div>

      <h3 className="project-title">ProjectRadar AI</h3>

      <div className="chip-row">
        <span className="chip">Java</span>
        <span className="chip">Spring Boot</span>
        <span className="chip">REST APIs</span>
        <span className="chip">MySQL</span>
        <span className="chip">Hibernate</span>
        <span className="chip">JPA</span>
        <span className="chip">Gemini AI</span>
        <span className="chip">OpenRouter</span>
      </div>

      <ul className="bullet-list">
        <li>
          Developed an AI-powered project recommendation platform using Java,
          Spring Boot, REST APIs, MySQL, JPA, and Hibernate.
        </li>

        <li>
          Analyzes skills, interests, technologies, experience, and career goals
          to recommend 30+ relevant projects.
        </li>

        <li>
          Integrated Gemini AI to generate project ideas with tech stack,
          difficulty, and implementation approach.
        </li>

        <li>
          Implemented OpenRouter as a fallback AI service when Gemini AI fails
          or is unavailable.
        </li>

        <li>
          Helps students discover resume-ready, industry-relevant, and
          hackathon-focused projects.
        </li>
      </ul>
    </motion.div>

    {/* MediCare AI */}
    <motion.div
      className="project-card"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.15 }}
    >
      <div className="project-route">
        <span className="method post">POST</span>/projects/medicare-ai
      </div>

      <h3 className="project-title">MediCare AI</h3>

      <div className="chip-row">
        <span className="chip">Java</span>
        <span className="chip">Spring Boot</span>
        <span className="chip">REST APIs</span>
        <span className="chip">MySQL</span>
        <span className="chip">Hibernate</span>
        <span className="chip">JPA</span>
        <span className="chip">Gemini AI</span>
        <span className="chip">OpenRouter</span>
      </div>

      <ul className="bullet-list">
        <li>
          Developed a backend healthcare system for patient, doctor,
          appointment, and medical record management.
        </li>

        <li>
          Built 15+ RESTful APIs for patient management, appointment
          scheduling, and medical records.
        </li>

        <li>
          Implemented secure CRUD operations using Hibernate and JPA with
          optimized entity relationships.
        </li>

        <li>
          Integrated Gemini AI to assist patients with enquiries and
          system-related information.
        </li>

        <li>
          Implemented OpenRouter as a fallback AI service when Gemini AI is
          unavailable.
        </li>

        <li>
          Applied MVC architecture and OOP principles for scalable and
          maintainable development.
        </li>
      </ul>
    </motion.div>

    <div className="deploy-strip">
      <div className="project-route" style={{ marginBottom: 0 }}>
        <span className="method post">POST</span>/infrastructure/deploy
      </div>

      <p>
        Deployed applications using Docker containers on AWS cloud
        infrastructure. Gained hands-on experience in server setup,
        application deployment, and container-based architecture for
        scalable systems.
      </p>
    </div>
  </div>
</motion.section>
