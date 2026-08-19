import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe2,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const outcomes = [
  "Better environmental decision-making",
  "Faster identification of emerging risks",
  "Stronger community participation",
  "Evidence-based planning and investment",
  "Improved coordination between stakeholders",
  "Measurable sustainability outcomes",
];

export default function Impact() {
  return (
    <section className="section impact-page">
      <div className="public-container">
        <div className="section-heading centered-heading">
          <span className="section-kicker">
            DESIGNED FOR IMPACT
          </span>

          <h1>
            Intelligence that supports
            <br />
            better environmental decisions.
          </h1>

          <p>
            SmartBlue is designed to help governments,
            organisations, communities and sustainability
            leaders move from fragmented information to
            measurable action.
          </p>
        </div>

        <div className="solutions-grid">
          <article className="solution-card">
            <div className="solution-icon">
              <Globe2 size={25} />
            </div>

            <h2>Environmental visibility</h2>

            <p>
              Create a shared picture of environmental conditions,
              infrastructure and community signals.
            </p>
          </article>

          <article className="solution-card">
            <div className="solution-icon">
              <Users size={25} />
            </div>

            <h2>Community participation</h2>

            <p>
              Give communities meaningful channels to contribute
              observations and environmental intelligence.
            </p>
          </article>

          <article className="solution-card">
            <div className="solution-icon">
              <BarChart3 size={25} />
            </div>

            <h2>Measurable outcomes</h2>

            <p>
              Monitor trends, programmes and environmental
              performance using structured data and analytics.
            </p>
          </article>
        </div>

        <div className="impact-wrapper">
          <div className="impact-heading">
            <span className="section-kicker">OUR OUTCOMES</span>

            <h2>Built around real-world results.</h2>
          </div>

          <div className="outcomes-list">
            {outcomes.map((outcome) => (
              <div className="outcome-item" key={outcome}>
                <CheckCircle2 size={21} />
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="final-cta">
          <div className="final-cta-content">
            <span className="section-kicker light-kicker">
              FROM DATA TO ACTION
            </span>

            <h2>
              Build environmental systems that create lasting
              impact.
            </h2>

            <p>
              Explore how SmartBlue can support your organisation,
              community or environmental programme.
            </p>

            <Link to="/register" className="cta-primary-button">
              Get started
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
