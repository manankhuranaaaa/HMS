import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HeartPulse } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'Features', to: '/#features', hash: 'features' },
  { label: 'Contact', to: '/#contact', hash: 'contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const scrollTo = (id) => {
    if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <HeartPulse className="w-7 h-7" />
          <span>MediCare HMS</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to, hash }) => (
            <button
              key={label}
              onClick={() => scrollTo(hash)}
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200 cursor-pointer"
            >
              {label}
            </button>
          ))}
          <Link
            to="/login"
            className="text-blue-600 border border-blue-600 px-4 py-1.5 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-blue-600 text-white px-4 py-1.5 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-600" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-white border-t border-gray-100">
          {navLinks.map(({ label, hash }) => (
            <button key={label} onClick={() => scrollTo(hash)} className="text-gray-600 hover:text-blue-600 font-medium text-left">
              {label}
            </button>
          ))}
          <Link to="/login" onClick={() => setOpen(false)} className="text-blue-600 font-medium">Login</Link>
          <Link to="/signup" onClick={() => setOpen(false)} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium text-center">Sign Up</Link>
        </div>
      )}
    </nav>
  );
}
