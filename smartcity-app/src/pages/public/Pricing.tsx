import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Community",
    description:
      "For community initiatives and small environmental programmes.",
    icon: Users,
    features: [
      "Environmental reporting",
      "Community observations",
      "Basic GIS visibility",
      "Environmental dashboards",
    ],
  },
  {
    name: "Organisation",
    description:
      "For NGOs, institutions and organisations managing environmental programmes.",
    icon: Building2,
    features: [
      "Advanced dashboards",
      "GIS intelligence",
      "Programme analytics",
      "Reporting and evidence",
      "Team collaboration",
    ],
  },
  {
    name: "Enterprise",
    description:
      "For governments, cities and large organisations requiring connected intelligence.",
    icon: Building2,
    features: [
      "Multi-team operations",
      "Real-time systems",
      "Advanced analytics",
      "Custom integrations",
      "Organisation-wide intelligence",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="section pricing-page">
      <div className="public-container">
        <div className="section-heading centered-heading">
          <span className="section-kicker">
            SMARTBLUE PLANS
          </span>

          <h1>
            Environmental intelligence
            <br />
            that grows with your mission.
          </h1>

          <p>
            Choose an operating model that fits your programme
            today and scale your environmental intelligence as
            your needs grow.
          </p>
        </div>

        <div className="solutions-grid">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <article className="solution-card" key={plan.name}>
                <div className="solution-icon">
                  <Icon size={25} />
                </div>

                <h2>{plan.name}</h2>

                <p>{plan.description}</p>

                <div className="outcomes-list">
                  {plan.features.map((feature) => (
                    <div className="outcome-item" key={feature}>
                      <CheckCircle2 size={18} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/register"
                  className="solution-link"
                >
                  Get started
                  <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="section-heading centered-heading">
          <p>
            Enterprise deployments can be configured around
            organisational requirements, data environments and
            operational workflows.
          </p>

          <Link to="/contact" className="primary-button">
            Talk to SmartBlue
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
}
