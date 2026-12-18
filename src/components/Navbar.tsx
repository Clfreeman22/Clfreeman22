import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, FileText } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Experience', path: '/experience' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6"
      >
        {/* Logo */}
        <NavLink
          to="/"
          className="text-3xl font-bold tracking-tight text-primary"
          onClick={() => setMenuOpen(false)}
        >
          CF.
        </NavLink>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary ${
                  isActive ? 'text-primary underline underline-offset-8' : 'text-muted'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/resume"
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            <FileText size={16} />
            Resume
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="text-primary md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="flex flex-col gap-4 border-t border-border px-6 py-4 md:hidden"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `font-medium transition-colors hover:text-primary ${
                  isActive ? 'text-primary underline underline-offset-4' : 'text-muted'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/resume"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-white"
          >
            <FileText size={16} />
            Resume
          </NavLink>
        </div>
      )}
    </header>
  )
}

export default Navbar