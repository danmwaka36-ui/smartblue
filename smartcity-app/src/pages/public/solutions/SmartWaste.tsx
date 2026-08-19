import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Map, Recycle, Trash2 } from "lucide-react";

export default function SmartWaste() {
  return (
    <div className="public-page">
      <section className="page-hero">
        <div className="public-container page-hero-grid">
          <div>
            <span className="section-kicker">SMARTWASTE</span>
            <h1>Waste intelligence for cleaner, circular communities.</h1>
            <p>
              SmartWaste connects waste mapping, smart bins, collection,
              segregation and circular economy intelligence in one system.
            </p>
            <Link to="/register" className="primary-button">
              Explore SmartWaste <ArrowRight size={18} />
            </Link>
          </div>

          <div className="page-visual-card">
            <Recycle size={44} />
            <strong>Waste Intelligence</strong>
            <span>Collection • Segregation • Circular Economy</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="public-container">
          <div className="feature-grid">
            <article className="feature-card"><Trash2 size={28} /><h3>SmartBins</h3><p>Connect waste collection points and operational monitoring.</p></article>
            <article className="feature-card"><Map size={28} /><h3>Waste mapping</h3><p>Identify waste hotspots and service gaps.</p></article>
            <article className="feature-card"><Recycle size={28} /><h3>Segregation</h3><p>Support source segregation and recovery.</p></article>
            <article className="feature-card"><BarChart3 size={28} /><h3>Circular economy</h3><p>Measure recovery, reuse and waste-management performance.</p></article>
          </div>
        </div>
      </section>
    </div>
  );
}
