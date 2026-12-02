import { Link } from 'react-router-dom';
import logo from '../../assets/images/udevs-logo.jpeg';
import './LandingPage.css';

const courses = [
  {
    title: 'Full Stack Web Development',
    description: 'HTML5, CSS3, React, Node, MongoDB',
  },
  {
    title: 'AI Content Creation',
    description: 'AI tools and Facebook monetization',
  },
  {
    title: 'Ecommerce',
    description: 'Etsy and Shopify store setup',
  },
  {
    title: 'Graphics Designer',
    description: 'Photoshop and Illustrator',
  },
];

const socialLinks = [
  { label: 'Facebook', icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/' },
  { label: 'LinkedIn', icon: 'fab fa-linkedin-in', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', icon: 'fab fa-instagram', href: 'https://www.instagram.com/' },
  { label: 'YouTube', icon: 'fab fa-youtube', href: 'https://www.youtube.com/' },
];

function getWhatsAppLink(message) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function LandingPage() {
  return (
    <main className="public-landing">
      <header className="landing-header">
        <Link className="landing-brand" to="/" aria-label="UDevs home">
          <span className="landing-logo-window" aria-hidden="true">
            <img src={logo} alt="" />
          </span>
        </Link>
        <nav className="landing-nav" aria-label="Main navigation">
          <Link className="landing-login" to="/login">Login</Link>
          <Link className="landing-register" to="/page-register">Register</Link>
        </nav>
      </header>

      <section className="landing-hero" aria-labelledby="landing-heading">
        <div className="landing-hero-copy">
          <p className="landing-eyebrow">Learn. Build. Grow.</p>
          <h1 id="landing-heading">Learn a skill that pays. In three months.</h1>
          <p className="landing-hero-description">
            Web development, AI content, ecommerce and graphic design.
            Physical and online classes.
          </p>
          <div className="landing-hero-actions">
            <a className="landing-button landing-button-light" href="#courses">Enroll now</a>
            <a
              className="landing-button landing-button-whatsapp"
              href={getWhatsAppLink('Hi UDevs, I would like to know more about your courses.')}
              target="_blank"
              rel="noreferrer"
            >
              <i className="fab fa-whatsapp" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>
        </div>
        <div className="landing-hero-visual" aria-label="Student photo and app screens coming soon">
          <div className="landing-visual-frame" aria-hidden="true">
            <div className="landing-visual-topbar"><span /><span /><span /></div>
            <div className="landing-visual-content">
              <div className="landing-visual-avatar">U</div>
              <div className="landing-visual-lines"><span /><span /><span /></div>
              <div className="landing-visual-card"><span /><span /></div>
            </div>
          </div>
          <p>Student photo + app screens</p>
        </div>
      </section>

      <section className="landing-courses" id="courses" aria-labelledby="courses-heading">
        <div className="landing-section-heading">
          <div>
            <p className="landing-eyebrow">Build your future</p>
            <h2 id="courses-heading">Our courses</h2>
          </div>
          <p>Practical skills. Expert guidance. A clear path to your next opportunity.</p>
        </div>
        <div className="landing-course-grid">
          {courses.map((course, index) => (
            <article className="landing-course-card" key={course.title}>
              <div className="landing-course-number">0{index + 1}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <span className="landing-duration">3 months</span>
              <a
                className="landing-course-inquiry"
                href={getWhatsAppLink(`Hi UDevs, I would like to ask about the ${course.title} course.`)}
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-whatsapp" aria-hidden="true" />
                Ask price on WhatsApp
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer className="landing-footer" id="landing-footer">
        <div className="landing-footer-brand">
          <Link className="landing-brand landing-brand-footer" to="/" aria-label="UDevs home">
            <span className="landing-logo-window" aria-hidden="true">
              <img src={logo} alt="" />
            </span>
          </Link>
          <p>Skills for your next step.</p>
        </div>
        <div className="landing-footer-links">
          <h2>Quick links</h2>
          <Link to="/">Home</Link>
          <a href="#courses">Courses</a>
          <Link to="/login">Login</Link>
          <Link to="/page-register">Register</Link>
        </div>
        <div className="landing-footer-social">
          <h2>Follow us</h2>
          <div className="landing-social-links">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <i className={social.icon} aria-hidden="true" />
              </a>
            ))}
            <a
              href={getWhatsAppLink('Hi UDevs, I would like to know more.')}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <i className="fab fa-whatsapp" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="landing-footer-contact">
          <a href="https://www.udevspvtltd.com" target="_blank" rel="noreferrer">www.udevspvtltd.com</a>
          <a href="mailto:hr@udevs.company">hr@udevs.company</a>
        </div>
        <div className="landing-footer-bottom">
          <span>© {new Date().getFullYear()} UDevs. All rights reserved.</span>
          <a href="#landing-heading">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default LandingPage;
