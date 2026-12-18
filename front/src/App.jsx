import {
  ArrowRight,
  BookOpen,
  MessageCircle,
  Church,
  GraduationCap,
  Menu,
  Sparkles,
  ShieldCheck,
  Heart,
  ChevronRight
} from "lucide-react";

import HourVerse from "components/hourVerse";
import "./index.css";

function App() {
  const features = [
    {
      icon: <MessageCircle />,
      title: "AI Church Assistant",
      description:
        "Get helpful answers to your questions about the church, its teachings, beliefs and activities."
    },
    {
      icon: <BookOpen />,
      title: "Bible Study",
      description:
        "Explore biblical teachings, understand scripture and strengthen your spiritual knowledge."
    },
    {
      icon: <Church />,
      title: "Church Resources",
      description:
        "Access relevant church documents, publications, guidelines and learning materials."
    },
    {
      icon: <GraduationCap />,
      title: "Spiritual Learning",
      description:
        "Discover opportunities to grow in faith through accessible learning resources."
    }
  ];

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">

          <a href="#" className="logo">
            <div className="logo-icon">
              <Sparkles size={23} />
            </div>

            <div>
              <h2>SDA Smart Assist</h2>
              <span>Your Faith. Your Knowledge.</span>
            </div>
          </a>

          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div className="nav-actions">
            <a href="/login" className="login-btn">Login</a>
            <a href="/register" className="primary-btn">
              Get Started <ArrowRight size={16} />
            </a>
          </div>

          <button className="mobile-menu">
            <Menu />
          </button>

        </div>
      </nav>


      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-label">
              <Sparkles size={15} />
              <span>WELCOME TO SDA SMART ASSIST</span>
            </div>

            <h1>
              Grow in Faith.
              <br />
              <span>Discover Knowledge.</span>
              <br />
              Stay Connected.
            </h1>

            <p>
              Your intelligent companion for exploring biblical
              knowledge, understanding Seventh-day Adventist
              teachings and accessing trusted church resources.
            </p>

            <div className="hero-buttons">
              <a href="/register" className="primary-btn hero-btn">
                Explore Smart Assist
                <ArrowRight size={18} />
              </a>

              <a href="#about" className="secondary-btn">
                Learn More
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <ShieldCheck size={20} />
              </div>

              <div>
                <strong>Knowledge you can trust</strong>
                <span>Faith-centered learning and assistance</span>
              </div>
            </div>

          </div>


          {/* HERO VISUAL */}
          <div className="hero-visual">

            <div className="visual-background"></div>

            <div className="main-card">

              <div className="card-top">
                <div className="assistant-avatar">
                  <Sparkles size={24} />
                </div>

                <div>
                  <h3>SDA Smart Assistant</h3>
                  <span className="online-status">
                    <span></span> Ready to assist
                  </span>
                </div>
              </div>

              <div className="chat-divider"></div>

              <div className="chat-message">
                <span className="message-label">YOU</span>
                <p>How can I strengthen my faith?</p>
              </div>

              <div className="chat-response">
                <div className="response-icon">
                  <Sparkles size={16} />
                </div>

                <div>
                  <span className="message-label">SMART ASSIST</span>
                  <p>
                    Strengthening your faith begins with a
                    consistent relationship with God through
                    prayer, Bible study and fellowship.
                  </p>

                  <div className="verse-box">
                    <BookOpen size={17} />
                    <div>
                      <strong>Hebrews 11:1</strong>
                      <span>
                        Now faith is the substance of things hoped for...
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="chat-input">
                <span>Ask anything about your faith...</span>
                <div><ArrowRight size={17} /></div>
              </div>

            </div>

            <div className="floating-card">
              <BookOpen size={20} />
              <div>
                <strong>Explore the Word</strong>
                <span>Learn something new today</span>
              </div>
            </div>

          </div>

        </div>

      </section>




    {/* VERSE OF THE HOUR */}
    <HourVerse />

   





      {/* FEATURES */}
      <section className="features section" id="features">

        <div className="section-heading">
          <span className="eyebrow">WHAT WE OFFER</span>

          <h2>
            Everything you need to
            <span> grow and learn</span>
          </h2>

          <p>
            A unified platform designed to make biblical knowledge,
            church information and spiritual learning more accessible.
          </p>
        </div>

        <div className="features-grid">

          {features.map((feature, index) => (
            <div className="feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <a href="/register" className="feature-link">
                Explore feature <ChevronRight size={17} />
              </a>

            </div>
          ))}

        </div>

      </section>


      {/* ABOUT */}
      <section className="about-section section" id="about">

        <div className="about-container">

          <div className="about-image">
            <div className="about-image-content">
              <Heart size={35} />
              <h3>Growing Together in Faith</h3>
              <p>Knowledge. Faith. Community.</p>
            </div>
          </div>

          <div className="about-content">

            <span className="eyebrow">ABOUT SDA SMART ASSIST</span>

            <h2>
              Bringing faith and
              <span> technology together.</span>
            </h2>

            <p>
              SDA Smart Assist is an intelligent digital platform
              designed to help users discover, understand and
              access Seventh-day Adventist knowledge and resources.
            </p>

            <p>
              Through AI-powered assistance and a centralized
              knowledge base, users can explore biblical teachings,
              access church information and continue their spiritual
              learning journey.
            </p>

            <a href="/register" className="primary-btn">
              Discover More <ArrowRight size={17} />
            </a>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="how-section section" id="how-it-works">

        <div className="section-heading">
          <span className="eyebrow">SIMPLE AND ACCESSIBLE</span>

          <h2>How Smart Assist works</h2>

          <p>
            Getting started is simple. Access knowledge and
            assistance whenever you need it.
          </p>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon"><Heart /></div>
            <h3>Create an Account</h3>
            <p>
              Join the platform and access your personalized
              learning experience.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <div className="step-icon"><MessageCircle /></div>
            <h3>Ask Your Questions</h3>
            <p>
              Interact with the AI assistant and explore
              questions about faith and church knowledge.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon"><BookOpen /></div>
            <h3>Learn and Grow</h3>
            <p>
              Discover useful resources and deepen your
              understanding through continuous learning.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="cta-section">

        <div className="cta-content">
          <span>YOUR JOURNEY STARTS HERE</span>

          <h2>
            Discover a smarter way
            <br />
            to grow in faith.
          </h2>

          <p>
            Explore knowledge, find answers and strengthen
            your connection with God's Word.
          </p>

          <a href="/register" className="cta-button">
            Get Started Today <ArrowRight size={18} />
          </a>
        </div>

      </section>


      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-container">

          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">
                <Sparkles size={22} />
              </div>

              <div>
                <h2>SDA Smart Assist</h2>
                <span>Your Faith. Your Knowledge.</span>
              </div>
            </div>

            <p>
              Empowering spiritual growth through intelligent
              technology and accessible church knowledge.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#">Home</a>
            <a href="#about">About Us</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div className="footer-links">
            <h4>Platform</h4>
            <a href="/login">Login</a>
            <a href="/register">Get Started</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} SDA Smart Assist. All rights reserved.</p>
          <p>Built to support faith, knowledge and community.</p>
        </div>

      </footer>

    </div>
  );
}

export default App;