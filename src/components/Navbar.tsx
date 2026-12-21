'use client';

import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/portfolio';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b theme-border backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
          <span className="w-8 h-8 rounded-lg flex items-center justify-center border accent-badge font-mono text-xs font-bold tracking-tight">
            KE
          </span>
          <span className="font-semibold tracking-tight text-sm sm:text-base">Kaltoum Elmounjid</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm theme-muted">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="h-9 px-3 rounded-lg border theme-border theme-surface flex items-center gap-1.5 text-xs font-medium hover:opacity-90 transition cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-3.5 h-3.5 accent-text" />
            ) : (
              <Moon className="w-3.5 h-3.5 accent-text" />
            )}
            <span className="hidden sm:inline">{isDark ? 'Blush' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-9 w-9 rounded-lg border theme-border theme-surface flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t theme-border px-4 py-3 theme-surface">
          <div className="flex flex-col gap-2 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 theme-muted nav-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
