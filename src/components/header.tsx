import { navLinks } from '../utils.ts';
import { type Theme } from '../hooks/use-theme.ts';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface HeaderProps {
  scrolled: boolean;
  mobileMenuOpen: boolean;
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onMobileMenuOpen: (isOpen: boolean) => void;
}

export const Header = ({
  scrolled,
  mobileMenuOpen,
  activeSection,
  theme,
  onToggleTheme,
  onMobileMenuOpen,
}: HeaderProps) => (
  <header
    className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'border-b border-rule bg-canvas/85 backdrop-blur-md'
        : 'border-b border-transparent bg-transparent'
    }`}
  >
    <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
      <a href="#" className="group flex items-center gap-3 text-ink">
        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-rule-strong bg-surface font-mono text-sm font-semibold text-ink transition-colors duration-200 group-hover:border-accent/50 group-hover:text-accent">
          JA
        </span>
        <span className="text-base font-semibold tracking-tight text-ink">
          Johnson Abraham
        </span>
      </a>
      <div className="flex items-center gap-2.5 md:gap-3">
        <nav className="hidden items-center gap-1 rounded-full border border-rule bg-surface/90 p-1 text-sm backdrop-blur-sm md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-1.5 font-medium transition-colors duration-200 ${
                activeSection === link.href.slice(1)
                  ? 'bg-ink text-canvas'
                  : 'text-ink-secondary hover:bg-surface-hover hover:text-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="theme-toggle-button"
          onClick={onToggleTheme}
          aria-label={
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          }
          title={
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          }
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>
        <button
          type="button"
          className="rounded-full border border-rule-strong bg-surface p-2 text-ink transition-colors hover:border-ink md:hidden"
          onClick={() => onMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  </header>
);
