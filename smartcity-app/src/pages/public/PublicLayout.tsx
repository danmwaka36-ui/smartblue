import { useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Waves,
} from "lucide-react";
import {
  Link,
  Outlet,
} from "react-router-dom";

const navigation = [
  {
    label: "Platform",
    href: "/platform",
  },
  {
    label: "Solutions",
    href: "/solutions",
  },
  {
    label: "Resilience",
    href: "/resilience",
  },
  {
    label: "Intelligence",
    href: "/intelligence",
  },
  {
    label: "Impact",
    href: "/impact",
  },
];

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <div className="public-app">
      <header className="public-header">
        <div className="public-container public-navbar">
          <Link
            to="/"
            className="brand"
            onClick={closeMobileMenu}
          >
            <div className="brand-icon">
              <Waves size={24} />
            </div>

            <div className="brand-copy">
              <span className="brand-name">
                SmartBlue
              </span>

              <span className="brand-tagline">
                Environmental Intelligence
              </span>
            </div>
          </Link>

          <nav className="desktop-nav">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="desktop-actions">
            <Link
              to="/login"
              className="login-link"
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className="nav-cta"
            >
              Get started
              <ArrowRight size={17} />
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() =>
              setMobileOpen((value) => !value)
            }
            aria-label="Toggle navigation"
          >
            {mobileOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="mobile-navigation">
            <div className="public-container mobile-navigation-inner">
              {navigation.map((item) => (
                <a
                  key={item.label}
                    href={item.href}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                  </a>
              ))}

              <div className="mobile-navigation-actions">
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="mobile-login"
                >
                  Sign in
                </Link>

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="mobile-cta"
                >
                  Get started
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="public-footer">
        <div className="public-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="brand">
                <div className="brand-icon">
                  <Waves size={22} />
                </div>

                <div className="brand-copy">
                  <span className="brand-name">
                    SmartBlue
                  </span>

                  <span className="brand-tagline">
                    Environmental Intelligence
                  </span>
                </div>
              </Link>

              <p>
                Environmental intelligence for
                resilient communities, smarter cities,
                and sustainable futures.
              </p>
            </div>

            <div className="footer-column">
              <h4>Platform</h4>

              <Link to="/platform">
                Environmental Intelligence
              </Link>

              <Link to="/solutions">
                Smart Solutions
              </Link>

              <Link to="/resilience">
                Community Resilience
              </Link>

              <Link to="/intelligence">
                GIS & Analytics
              </Link>
            </div>

            <div className="footer-column">
              <h4>Solutions</h4>

              <Link to="/solutions">
                SmartDrain AI
              </Link>

              <Link to="/solutions">
                SmartWaste
              </Link>

              <Link to="/solutions">
                Blue Economy
              </Link>

              <Link to="/solutions">
                Climate Intelligence
              </Link>
            </div>

            <div className="footer-column">
              <h4>Company</h4>

              <Link to="/impact">
                Our Impact
              </Link>

              <Link to="/login">
                Sign in
              </Link>

              <Link to="/register">
                Create account
              </Link>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} SmartBlue.
              Environmental Intelligence Platform.
            </span>

            <span>
              Built for resilient communities and
              sustainable cities.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
