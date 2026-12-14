
import { useEffect, useState } from 'react';
import './App.css';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyWbaBKyvm4mPHJA2TAmixMp9Y4ezH5ZZLVuE1vR7VKL2igXsbVTzmjCdK4C3tXsdE8wQ/exec';

const offerings = {
  academics: [
    ['Research Paper Assistance', 'Structured support for developing a clear research question, literature review and academic argument.'],
    ['Dissertation Assistance', 'Research planning, chapter development and editorial guidance throughout the dissertation process.'],
    ['Thesis Assistance', 'Methodical assistance with research structure, sources, analysis and presentation.'],
    ['Whole PhD Assistance', 'Long-term research support across planning, writing milestones and academic refinement.'],
    ['Full Course in Legal Research', 'A guided learning experience covering legal research methods, sources and research writing.']
  ],
  litigation: [
    ['General Research on Topics or Issues', 'Focused research into legal topics, questions and issues using relevant sources.'],
    ['Fact-Based Research', 'Organised research support to identify, review and arrange information around a defined set of facts.']
  ],
  others: [
    ['Independent Research Assistance', 'Research support for individuals pursuing independent study and legal inquiry.'],
    ['Project-Based Research Assistance', 'Defined research assistance for projects with specific scope, objectives and deliverables.']
  ]
};

function App() {
  const [active, setActive] = useState('');
  const [cursor, setCursor] = useState({ x: -500, y: -500 });

  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Academics',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    const move = (e) => setCursor({
      x: e.clientX,
      y: e.clientY
    });

    window.addEventListener('pointermove', move, { passive: true });

    return () => {
      window.removeEventListener('pointermove', move);
    };
  }, []);

  const jump = (id) => {
    setActive(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };


const submit = async (e) => {
  e.preventDefault();

  if (submitting) return;

  setSubmitting(true);
  setSubmitMessage('');
  setSubmitStatus('');

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim()
      })
    });

    // no-cors returns an opaque response.
    // The actual spreadsheet write must be verified separately.
    setSubmitStatus('pending');
    setSubmitMessage(
      'Your enquiry request has been sent. Thank you for contacting Legally Ghosted.'
    );

    setForm({
      name: '',
      email: '',
      service: 'Academics',
      message: ''
    });

  } catch (error) {
    console.error('Google Sheets submission error:', error);

    setSubmitStatus('error');
    setSubmitMessage(
      'Unable to send your enquiry. Please check your connection and try again.'
    );

  } finally {
    setSubmitting(false);
  }
};

      setSubmitStatus('success');
      setSubmitMessage(
        'Your enquiry has been sent. Thank you for contacting Legally Ghosted.'
      );

      setForm({
        name: '',
        email: '',
        service: 'Academics',
        message: ''
      });

    } catch (error) {
      console.error('Enquiry submission error:', error);

      setSubmitStatus('error');
      setSubmitMessage(
        'Unable to send your enquiry. Please try again.'
      );

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="site-shell"
      style={{
        '--cursor-x': `${cursor.x}px`,
        '--cursor-y': `${cursor.y}px`
      }}
    >
      <div className="cursor-aura" aria-hidden="true" />

      <header className="header wrap">
        <a className="brand" href="#home">
          <span className="brand-name">
            LEGALLY GHOSTED<span className="brand-dot">.</span>
          </span>
          <span className="brand-tagline">
            A Community for Legal Researchers
          </span>
        </a>

        <nav className="nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#research">Research Areas</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">
            Contact <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              INDEPENDENT THOUGHT. RIGOROUS RESEARCH.
            </div>

            <h1>
              The pursuit of<br />
              <em>legal understanding.</em>
            </h1>

            <p className="hero-lede">
              A dedicated community for academic inquiry, litigation
              research and the advancement of legal knowledge.
            </p>

            <div className="hero-actions">
              <button
                className="button-primary"
                onClick={() => jump('research')}
              >
                Explore research areas <span>↗</span>
              </button>

              <a className="text-link" href="#about">
                Discover our approach <span>→</span>
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />

            <div className="art-card">
              <div className="art-top">
                <span className="monogram">LG.</span>
                <span className="art-index">EST. FOR INQUIRY</span>
              </div>

              <div className="art-rule" />

              <div className="art-title">
                A Community<br />
                for Legal<br />
                <i>Researchers.</i>
              </div>

              <div className="art-bottom">
                <span>Independent thinking.</span>
                <span>Rigorous research.</span>
              </div>
            </div>

            <div className="floating-note">
              <span className="note-mark">§</span>
              <span>Research with<br />purpose</span>
            </div>

            <div className="hero-glow" />
          </div>

          <div className="hero-foot">
            <span>01 — A PLACE FOR INQUIRY</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="research-section section-pad" id="research">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  OUR AREAS OF WORK
                </div>
                <h2>Research, with<br /><em>direction.</em></h2>
              </div>

              <p>
                Different questions call for different approaches.
                Explore the areas where we offer focused research assistance.
              </p>
            </div>

            <div className="category-grid">
              {[
                ['academics', 'Academics', 'For scholars, students and the pursuit of academic excellence.'],
                ['litigation', 'Litigation', 'Research support for legal issues, facts and focused inquiry.'],
                ['others', 'Others', 'Flexible research assistance for independent and project-based work.']
              ].map(([id, title, description], index) => (
                <button
                  key={id}
                  className={`category-card ${id}-card ${active === id ? 'selected' : ''}`}
                  onClick={() => jump(id)}
                >
                  <span className="category-symbol">
                    {title[0]}
                  </span>

                  <span className="category-number">
                    0{index + 1} / AREA
                  </span>

                  <span className="category-name">
                    {title}<span className="arrow">↗</span>
                  </span>

                  <span className="category-desc">
                    {description}
                  </span>

                  <span className="card-bottom">
                    EXPLORE AREA <span>→</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section section-pad">
          <div className="wrap">
            <div className="services-intro">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                HOW WE CAN HELP
              </div>

              <h2>
                Focused support.<br />
                <em>Thoughtful process.</em>
              </h2>

              <p>
                Explore the services within each research area.
                Every engagement begins with understanding the
                question, scope and intended outcome.
              </p>
            </div>

            {Object.entries(offerings).map(([key, services]) => (
              <div className="service-group" id={key} key={key}>
                <div className="service-heading">
                  <h3>
                    <span>{key[0].toUpperCase()}</span>
                    {key.slice(1)}
                  </h3>

                  <p>
                    {key === 'academics'
                      ? 'Academic research and learning'
                      : key === 'litigation'
                        ? 'Issue-led and fact-based research'
                        : 'Independent and project-based'}
                  </p>
                </div>

                <div className="service-list">
                  {services.map(([title, description], index) => (
                    <article className="service-item" key={title}>
                      <span className="service-index">
                        0{index + 1}
                      </span>

                      <div>
                        <h4>{title}</h4>
                        <p>{description}</p>
                      </div>

                      <span className="service-arrow">↗</span>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="wrap about-layout">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                THE THINKING BEHIND THE WORK
              </div>

              <h2>
                Good research<br />
                begins with a<br />
                <em>better question.</em>
              </h2>
            </div>

            <div className="about-content">
              <p className="about-lede">
                Legally Ghosted is built around a simple belief:
                meaningful legal understanding comes from asking
                precise questions, examining information carefully
                and communicating findings clearly.
              </p>

              <div className="principles">
                {[
                  ['01', 'Clarity of purpose', 'Define the question, scope and intended outcome before beginning the research process.'],
                  ['02', 'Methodical inquiry', 'Approach sources and information with care, structure and attention to detail.'],
                  ['03', 'Thoughtful outcomes', 'Present research in a clear, organised and useful form that supports further learning.']
                ].map(([number, title, description]) => (
                  <article key={number}>
                    <span>{number}</span>
                    <div>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="wrap contact-layout">
            <div className="contact-copy">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                START A CONVERSATION
              </div>

              <h2>
                Have a research<br />
                <em>question?</em>
              </h2>

              <p>
                Tell us a little about your requirement.
                We'll use the details to understand the nature
                and scope of your enquiry.
              </p>

              <div className="contact-aside">
                <span className="aside-mark">LG.</span>
                <span>
                  Thoughtful research<br />
                  starts with a conversation.
                </span>
              </div>
            </div>

            <form className="contact-form" onSubmit={submit}>
              <div className="form-heading">
                <span>ENQUIRY FORM</span>
                <span>01 — 04</span>
              </div>

              <label>
                Full name
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Your name"
                />
              </label>

              <label>
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Research area
                <select
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                >
                  <option>Academics</option>
                  <option>Litigation</option>
                  <option>Others</option>
                </select>
              </label>

              <label>
                Research requirement
                <textarea
                  required
                  rows="4"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Briefly describe your research requirement..."
                />
              </label>

              <button
                className="button-primary submit-button"
                type="submit"
                disabled={submitting}
              >
                {submitting ? 'Sending...' : 'Submit enquiry'}
                <span>↗</span>
              </button>

              {submitMessage && (
                <p
                  className="form-notice"
                  role="status"
                  aria-live="polite"
                  data-status={submitStatus}
                >
                  {submitMessage}
                </p>
              )}

              <p className="form-privacy">
                Your information will only be used to understand
                and respond to your enquiry.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-main">
          <a className="footer-brand" href="#home">
            LEGALLY GHOSTED<span>.</span>
            <small>A Community for Legal Researchers</small>
          </a>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#research">Research Areas</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <a className="back-top" href="#home">
            BACK TO TOP ↑
          </a>
        </div>

        <div className="wrap footer-bottom">
          <p>
            © {new Date().getFullYear()} Legally Ghosted. All rights reserved.
          </p>

          <p>
            Legally Ghosted is a research assistance and learning platform,
            not a law firm. Research assistance does not constitute legal
            advice or legal representation.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
