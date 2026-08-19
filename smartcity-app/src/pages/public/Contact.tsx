import {
  ArrowRight,
  Building2,
  Mail,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <section className="section contact-page">
      <div className="public-container">
        <div className="section-heading centered-heading">
          <span className="section-kicker">
            CONNECT WITH SMARTBLUE
          </span>

          <h1>
            Let's build smarter environmental systems.
          </h1>

          <p>
            Whether you represent a community, NGO, government
            institution or sustainability programme, SmartBlue
            can help connect your environmental intelligence.
          </p>
        </div>

        <div className="solutions-grid">
          <article className="solution-card">
            <div className="solution-icon">
              <Building2 size={25} />
            </div>

            <h2>Organisations & institutions</h2>

            <p>
              Explore how SmartBlue can support environmental
              programmes, operational teams and institutional
              decision-making.
            </p>

            <Link to="/register" className="solution-link">
              Create an account
              <ArrowRight size={17} />
            </Link>
          </article>

          <article className="solution-card">
            <div className="solution-icon">
              <MessageSquare size={25} />
            </div>

            <h2>Partnerships</h2>

            <p>
              Discuss partnerships, pilots, research initiatives
              and environmental intelligence programmes.
            </p>

            <a
              href="mailto:hello@smartblue.africa"
              className="solution-link"
            >
              Contact SmartBlue
              <ArrowRight size={17} />
            </a>
          </article>

          <article className="solution-card">
            <div className="solution-icon">
              <Mail size={25} />
            </div>

            <h2>General enquiries</h2>

            <p>
              Have a question about the platform or want to
              understand how SmartBlue could fit your needs?
            </p>

            <a
              href="mailto:hello@smartblue.africa"
              className="solution-link"
            >
              Send an enquiry
              <ArrowRight size={17} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
