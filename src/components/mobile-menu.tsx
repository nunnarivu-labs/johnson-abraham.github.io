import { navLinks } from '../utils.ts';

interface MobileMenuProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
}

export function MobileMenu({ open, activeSection, onClose }: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 top-20 z-40 bg-canvas/98 backdrop-blur-md transition-all duration-300 md:hidden ${
        open
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
      }`}
    >
      <nav className="flex h-full flex-col items-center justify-center space-y-4 px-6">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            className={`w-full max-w-xs rounded-full border px-6 py-3.5 text-center text-lg font-medium transition-colors ${
              activeSection === link.href.slice(1)
                ? 'border-ink bg-ink text-canvas'
                : 'border-rule bg-surface text-ink hover:border-rule-strong'
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
