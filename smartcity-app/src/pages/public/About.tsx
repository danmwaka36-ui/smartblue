import { Link } from "react-router-dom";
import { ArrowRight, BrainCircuit, Globe2, ShieldCheck, Users } from "lucide-react";

export default function About() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container page-hero-grid">
          <div>
            <span className="section-kicker">ABOUT SMARTBLUE</span>
            <h1>Environmental intelligence for a changing world.</h1>
            <p>
              SmartBlue connects environmental data, artificial intelligence,
              GIS, connected systems and communities into one platform for
              better decisions and stronger resilience.
            </p>
            <div className="hero-actions">
              <Link to="/platform" className="primary-button">
                Explore the platform <ArrowRight size={18} />
              </Link>
              <Link to="/register" className="secondary-button">
                Get started
              </Link>
            </div>
          </div>

          <div className="page-visual-card">
            <Globe2 size={42} />
            <h3>One connected intelligence ecosystem</h3>
            <p>
              From environmental monitoring to community action, SmartBlue
              turns fragmented information into coordinated intelligence.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="feature-grid">
            <article className="feature-card">
              <BrainCircuit size={28} />
              <h3>Intelligent</h3>
              <p>AI and analytics help identify patterns, risks and opportunities.</p>
            </article>

            <article className="feature-card">
              <ShieldCheck size={28} />
              <h3>Resilience-focused</h3>
              <p>Environmental intelligence supports preparedness and local action.</p>
            </article>

            <article className="feature-card">
              <Users size={28} />
              <h3>Community-centered</h3>
              <p>Communities contribute observations and participate in solutions.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
