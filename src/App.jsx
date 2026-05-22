import profileImage from '../profile.png'
import './App.css'

const projectLinks = [
  {
    title: 'Webinar Programme Framework',
    category: 'Web platform',
    summary:
      'A Django-powered webinar marketing and registration platform with speakers, programme timeline, pricing tiers, Paystack checkout, and post-event offers.',
    highlights: ['Django', 'Paystack', 'Registration flow', 'Event marketing'],
    link: 'https://github.com/Chihambakwep22/WEBINAR-PROGRAMME-FRAMEWORK.git',
  },
  {
    title: 'Thale-Quants / Seed of Africa',
    category: 'React + Django ecosystem',
    summary:
      'A React and Django full-stack platform for enterprise and supplier development with role-based content, dashboards, case studies, and a content-rich marketing site.',
    highlights: ['React', 'Django REST', 'Role-based UX', 'Content platform'],
    link: 'https://github.com/Chihambakwep22/SEED-OF-AFRICA.git',
  },
  {
    title: 'Smart Eye',
    category: 'Desktop wellness app',
    summary:
      'A PyQt desktop app for screen-time tracking, eye monitoring, drowsiness alerts, offline advice, and local analytics.',
    highlights: ['PyQt6', 'OpenCV', 'MediaPipe', 'SQLite'],
    link: 'https://github.com/Chihambakwep22/smart_eye_app.git',
  },
  {
    title: 'School ERP + LMS',
    category: 'Operations dashboard',
    summary:
      'A role-driven school system with admin, operations, teacher, student, and parent views covering attendance, fees, results, and notifications.',
    highlights: ['React', 'Express', 'PostgreSQL', 'RBAC'],
    link: 'https://github.com/Chihambakwep22/SMS.git',
  },
  {
    title: 'Smart Agro',
    category: 'Mobile farming assistant',
    summary:
      'A Flutter app for farmers with AI crop diagnosis, weather updates, market insights, multilingual support, and offline-friendly tools.',
    highlights: ['Flutter', 'Django', 'AI diagnostics', 'Weather data'],
    link: 'https://github.com/Chihambakwep22/SMART_AGRO.git',
  },
  {
    title: 'E-Hive Biz',
    category: 'Youth commerce app',
    summary:
      'A Flutter marketplace for youth entrepreneurs with earnings tracking, invoicing, marketplace flows, AI insights, and offline/USSD-friendly access.',
    highlights: ['Flutter', 'Marketplace', 'Invoice flow', 'AI insights'],
    link: 'https://github.com/Chihambakwep22/E-HIVE-BIZ.git',
  },
]

const metrics = [
  { value: '6', label: 'featured repos' },
  { value: '3', label: 'platforms' },
  { value: '1', label: 'portfolio story' },
]

function App() {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="profile-strip">
            <img src={profileImage} alt="Prince Chihambakwe" className="avatar" />
            <div className="profile-copy">
              <p className="profile-name">Prince Chihambakwe</p>
              <p className="profile-role">Bindura University of Science Education</p>
              <p className="profile-role">Software Engineering</p>
              <p className="profile-role">Degree pending</p>
            </div>
          </div>

          <p className="eyebrow">Selected work from your repo folder</p>
          <h1>Product-focused builds across web, mobile, and desktop.</h1>
          <p className="lede">
            This portfolio turns the projects in <span>git.txt</span> into a polished, single-page showcase.
            Each card summarizes the product, the stack, and the problem it solves.
          </p>

          <div className="metric-row" aria-label="Portfolio metrics">
            {metrics.map((metric) => (
              <article key={metric.label} className="metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View projects
            </a>
            <a className="button button-secondary" href="#contact">
              Contact me
            </a>
          </div>
        </div>
      </section>

      <section className="section-block" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Featured projects</p>
          <h2>Built to solve real problems, not just fill a gallery.</h2>
          <p>
            The projects below were inferred from the repository links you placed in the folder.
            They span event systems, educational tools, agriculture, commerce, and wellness software.
          </p>
        </div>

        <div className="project-grid">
          {projectLinks.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-topline">
                <span>{project.category}</span>
                <a href={project.link} target="_blank" rel="noreferrer">
                  Source
                </a>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tag-list">
                {project.highlights.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block contact-block" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk about your next project.</h2>
          <p>
            WhatsApp: <a href="https://wa.me/263782200476" target="_blank" rel="noreferrer">+263 78 220 0476</a>
            <br />
            Email: <a href="mailto:princechihambakwe@gmail.com">princechihambakwe@gmail.com</a>
          </p>
        </div>
        <div className="contact-actions">
          <a className="button button-primary" href="https://wa.me/263782200476" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a className="button button-secondary" href="mailto:princechihambakwe@gmail.com">
            Email me
          </a>
          <a className="button button-secondary" href="https://github.com/Chihambakwep22" target="_blank" rel="noreferrer">
            GitHub profile
          </a>
        </div>
      </section>
    </main>
  )
}

export default App
