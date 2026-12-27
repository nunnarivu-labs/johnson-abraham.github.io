import { Mail } from 'lucide-react';
import { Github } from '../icons/github.tsx';
import { LinkedIn } from '../icons/linkedIn.tsx';

export const ContactFooter = () => (
  <footer
    id="contact"
    className="border-t border-rule bg-canvas pt-20 pb-12 text-center md:pt-28 md:pb-16"
  >
    <div className="mx-auto max-w-6xl px-6">
      <div className="animate-on-scroll mx-auto max-w-2xl">
        <p className="section-kicker-centered">Contact</p>
        <h2 className="section-title mx-auto">
          Thanks for visiting my portfolio.
        </h2>
        <p className="section-copy mx-auto max-w-lg">
          I'm always happy to connect and talk about technology.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:johnsonabraham@nunnarivulabs.in"
            className="primary-button"
          >
            <Mail className="h-4 w-4" /> Send me an email
          </a>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/johnson-abraham"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="social-link-architectural"
            >
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/johnson-abraham/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-link-architectural"
            >
              <LinkedIn />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-20 border-t border-rule pt-8 text-sm text-ink-muted">
        <p>
          &copy; {new Date().getFullYear()} Johnson Abraham. All rights
          reserved.
        </p>
      </div>
    </div>
  </footer>
);
