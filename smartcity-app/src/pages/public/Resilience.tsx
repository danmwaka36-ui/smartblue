import {
  ArrowRight,
  CheckCircle2,
  CloudRain,
  Leaf,
  ShieldCheck,
  Users,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  "Community reporting and local environmental observations",
  "Climate and environmental risk awareness",
  "Preparedness and early-action intelligence",
  "Evidence for local planning, advocacy and investment",
];

export default function Resilience() {
  return (
    <section className="section resilience-page">
      <div className="public-container">
        <div className="section-heading centered-heading">
          <span className="section-kicker">
            COMMUNITY RESILIENCE
          </span>

          <h1>
            Stronger communities through
            environmental intelligence.
          </h1>

          <p>
            SmartBlue connects environmental information,
            institutions and communities so people can
            understand risks, prepare earlier and coordinate
            meaningful action.
          </p>
        </div>

        <div className="resilience-grid">
          <div className="resilience-content">
            <h2>Turn local knowledge into actionable intelligence.</h2>

            <p>
              Communities experience environmental change first.
              SmartBlue creates a structured connection between
              those observations and the organisations responsible
              for planning, response and investment.
            </p>

            <div className="resilience-features">
              {features.map((feature) => (
                <div className="resilience-feature" key={feature}>
                  <CheckCircle2 size={21} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Link to="/register" className="primary-button">
              Build resilient communities
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="resilience-visual">
            <div className="resilience-map-card">
              <div className="resilience-map-header">
                <div>
                  <span>COMMUNITY RESILIENCE INDEX</span>
                  <h3>Local Intelligence Network</h3>
                </div>

                <div className="resilience-score">82</div>
              </div>

              <div className="resilience-map-body">
                <div className="network-center">
                  <ShieldCheck size={32} />
                </div>

                <div className="network-ring ring-one" />
                <div className="network-ring ring-two" />

                <div className="network-point point-one">
                  <Users size={17} />
                </div>

                <div className="network-point point-two">
                  <CloudRain size={17} />
                </div>

                <div className="network-point point-three">
                  <Leaf size={17} />
                </div>

                <div className="network-point point-four">
                  <Wind size={17} />
                </div>
              </div>

              <div className="resilience-map-footer">
                <div>
                  <span>Preparedness</span>
                  <strong>High</strong>
                </div>

                <div>
                  <span>Environmental Risk</span>
                  <strong>Moderate</strong>
                </div>

                <div>
                  <span>Community Signals</span>
                  <strong>Live</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
