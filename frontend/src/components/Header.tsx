import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/industries', label: 'Industries' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/why-choose-us', label: 'Why Choose Us' },
    { href: '/testimonials', label: 'Testimonials' },
    { href: '/blog', label: 'Blog' },
  ];

  const handleContactClick = () => {
    navigate({ to: '/contact' });
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">Glocare</span>
            <span className="text-2xl font-bold text-teal-600 ml-1">Assist</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="transition-colors hover:text-blue-600 text-foreground/80"
              activeProps={{ className: 'text-blue-600 font-semibold' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <Button onClick={handleContactClick} className="bg-blue-600 hover:bg-blue-700">
            Contact Us
          </Button>
        </div>

        <div className="md:hidden">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-50"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-[280px] bg-white shadow-lg">
            <div className="flex flex-col p-6 pt-20">
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="text-lg font-medium transition-colors hover:text-blue-600 py-2"
                    onClick={() => setIsOpen(false)}
                    activeProps={{ className: 'text-blue-600 font-semibold' }}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button onClick={handleContactClick} className="bg-blue-600 hover:bg-blue-700 mt-6">
                  Contact Us
                </Button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
