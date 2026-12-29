import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, MessageCircle, Youtube } from "lucide-react";
import { mediaUrl } from "@/lib/content-rules";

const WHATSAPP_NUMBER = "919582819668";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const JOBS_URL = "https://jobs.solarismypassion.com";
const MARKETPLACE_URL = "https://www.ecohouseindia.com/";

const trainingLinks = [
  ["Solar Business Training", "solar-installation-training"],
  ["MW Solar Training", "mw-solar-training"],
  ["BESS Training", "bess-training"],
  ["Practical Solar Training", "practical-solar-training"],
] as const;

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/solarisourpassion/",
    Icon: Linkedin,
  },
  { label: "Instagram", href: "https://www.instagram.com/solarismypassion/", Icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@Solarismypassion/featured", Icon: Youtube },
] as const;

const legalLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms", "/terms"],
  ["Refund Policy", "/refund-policy"],
] as const;

const footerLink =
  "rounded-sm text-sm text-primary-foreground/75 no-underline transition-colors hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 rounded-t-[30px] bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-[5%] py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <Link
              to="/"
              aria-label="Solar Is My Passion home"
              className="inline-flex rounded-xl bg-background p-3"
            >
              <img
                src={mediaUrl("2023/04/cropped-solarismypassion.png")}
                alt="Solar Is My Passion"
                loading="lazy"
                className="block h-10 w-auto"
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
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-background px-5 py-3 text-sm font-extrabold text-primary no-underline transition-colors hover:bg-sun hover:text-sun-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun sm:self-auto"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3"
            >
              <div>
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground">
                  Training
                </h3>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {trainingLinks.map(([label, slug]) => (
                    <li key={slug}>
                      <Link to="/$" params={{ _splat: slug }} className={footerLink}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground">
                  Explore
                </h3>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  <li>
                    <Link to="/" className={footerLink}>
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/community" className={footerLink}>
                      Community
                    </Link>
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
                    <Link to="/$" params={{ _splat: "contact-us" }} className={footerLink}>
                      Contact us
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground">
                  Resources
                </h3>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  <li>
                    <Link to="/blog" className={footerLink}>
                      Blogs
                    </Link>
                  </li>
                  <li>
                    <Link to="/simp-awards" className={footerLink}>
                      SIMP Awards
                    </Link>
                  </li>
                  <li>
                    <Link to="/" hash="testimonials" className={footerLink}>
                      Testimonials
                    </Link>
                  </li>
                  <li>
                    <Link to="/" hash="expert-courses" className={footerLink}>
                      Expert Courses
                    </Link>
                  </li>
                  <li>
                    <Link to="/" hash="faq" className={footerLink}>
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-primary-foreground/15 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground/80 transition-colors hover:border-sun hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:justify-end">
            {legalLinks.map(([label, to]) => (
              <Link key={to} to={to} className={footerLink}>
                {label}
              </Link>
            ))}
            <span className="text-sm text-primary-foreground/60">© {year} Solar Is My Passion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
