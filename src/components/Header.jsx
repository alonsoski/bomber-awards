import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

const links = [
  { href: '#paseo-gala', label: 'El Paseo y La Gala' },
  { href: '#sede', label: 'Miami Rulo' },
  { href: '#productora', label: 'Productora AyC' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container header__bar">
        <a href="#inicio" className="header__brand" onClick={closeMenu}>
          <img
            src={`${import.meta.env.BASE_URL}favicon.png`}
            alt=""
            className="header__brand-logo"
            width="40"
            height="40"
          />
          <span className="header__brand-name">Bomberitos Awards</span>
        </a>

        <nav aria-label="Navegación principal" className="header__nav">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="header__nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a href="#productora" className="header__vote-btn">
            Conoce a AyC
          </a>

          <button
            type="button"
            className="header__menu-btn"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="header__drawer">
          <nav aria-label="Navegación móvil" className="header__drawer-nav">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="header__drawer-link" onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
