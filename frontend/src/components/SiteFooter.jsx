import { Link } from "react-router-dom";
import { MessageCircle, Play } from "lucide-react";
import { upload } from "../lib/wp.js";

function InstagramIcon({ size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon({ size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.41h2.67ZM7 8.24a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29-1.4 0-1.61 1.09-1.61 2.22V18H10V9.41h2.56v1.17h.04a2.81 2.81 0 0 1 2.53-1.39c2.7 0 3.21 1.78 3.21 4.1Z" />
    </svg>
  );
}

const WHATSAPP_NUMBER = "919582819668";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const JOBS_URL = "https://jobs.solarismypassion.com";
const MARKETPLACE_URL = "https://www.ecohouseindia.com/";

const trainingLinks = [
  ["Solar Business Training", "solar-installation-training"],
  ["MW Solar Training", "mw-solar-training"],
  ["BESS Training", "bess-training"],
  ["Practical Solar Training", "practical-solar-training"],
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/solarisourpassion/",
    Icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/solarismypassion/",
    Icon: InstagramIcon,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Solarismypassion/featured",
    Icon: Play,
  },
];

const legalLinks = [
  ["Privacy Policy", "/privacy-policy/"],
  ["Terms", "/terms/"],
  ["Refund Policy", "/refund-policy/"],
];

const footerLink =
  "rounded-sm text-sm text-primary-foreground/75 no-underline transition-colors hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 w-full rounded-t-[30px] bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-[5%] py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <Link
              to="/"
              aria-label="Solar Is My Passion home"
              className="inline-flex rounded-xl bg-background p-3"
            >
              <img
                src={upload("2023/04/cropped-solarismypassion.png")}
                alt="Solar Is My Passion"
                loading="lazy"
                className="block h-14 w-auto"
              />
            </Link>

            <p className="mt-6 max-w-sm text-base leading-relaxed text-primary-foreground/75">
              Training, jobs and practical guides for India’s solar professionals, businesses and
              homeowners.
            </p>
          </div>

          <div>
            <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-extrabold">Need help? Chat with us</h2>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-background px-6 py-3 text-sm font-extrabold text-primary no-underline transition-colors hover:bg-sun hover:text-sun-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun sm:self-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3"
            >
              <div>
                <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground">
                  Training
                </h3>
                <ul className="m-0 flex list-none flex-col gap-4 p-0">
                  {trainingLinks.map(([label, slug]) => (
                    <li key={slug}>
                      <Link to={`/${slug}/`} className={footerLink}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground">
                  Explore
                </h3>
                <ul className="m-0 flex list-none flex-col gap-4 p-0">
                  <li>
                    <Link to="/" className={footerLink}>Home</Link>
                  </li>
                  <li>
                    <Link to="/#community-heading" className={footerLink}>Community</Link>
                  </li>
                  <li>
                    <a href={JOBS_URL} target="_blank" rel="noreferrer" className={footerLink}>
                      Jobs
                    </a>
                  </li>
                  <li>
                    <a
                      href={MARKETPLACE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className={footerLink}
                    >
                      SPL Marketplace
                    </a>
                  </li>
                  <li>
                    <Link to="/contact-us/" className={footerLink}>Contact us</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground">
                  Resources
                </h3>
                <ul className="m-0 flex list-none flex-col gap-4 p-0">
                  <li>
                    <Link to="/blog/" className={footerLink}>Blogs</Link>
                  </li>
                  <li>
                    <Link to="/awards/" className={footerLink}>SIMP Awards</Link>
                  </li>
                  <li>
                    <Link to="/#testimonials" className={footerLink}>Testimonials</Link>
                  </li>
                  <li>
                    <Link to="/#expert-courses" className={footerLink}>Expert Courses</Link>
                  </li>
                  <li>
                    <Link to="/#faq" className={footerLink}>FAQ</Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-primary-foreground/15 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-12 w-12 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground/80 transition-colors hover:border-sun hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end">
            {legalLinks.map(([label, to]) => (
              <Link key={to} to={to} className={footerLink}>
                {label}
              </Link>
            ))}
            <span className="text-sm text-primary-foreground/60">
              © {year} Solar Is My Passion
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
