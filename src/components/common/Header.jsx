import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Search, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Produk', href: '/produk' },
    { name: 'Tentang Kami', href: '/tentang' },
    { name: 'Workshop', href: '/workshop' },
    { name: 'Testimoni', href: '/testimoni' },
    { name: 'Blog', href: '/blog' },
    { name: 'Galeri', href: '/galeri' },
    { name: 'Kontak', href: '/kontak' }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl">J</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-gray-900">JVOUSE</span>
              <span className="block text-xs text-gray-600">Exhaust Indonesia</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-red-600 relative ${
                  isActive(item.href) 
                    ? 'text-red-600' 
                    : isScrolled ? 'text-gray-900' : 'text-black'
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-red-600 rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="sm"
              className={`hidden md:flex ${
                isScrolled ? 'text-gray-900 hover:text-red-600' : 'text-white hover:text-red-200'
              }`}
            >
              <Search className="w-4 h-4" />
            </Button>

            {/* WhatsApp Button */}
            <Button
              variant="ghost"
              size="sm"
              className={`hidden md:flex ${
                isScrolled ? 'text-green hover:text-green-600' : 'text-green hover:text-green-200'
              }`}
              onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
            >
              <MessageCircle className="w-4 h-4 mr-1" />
              <span className="text-xs">WhatsApp</span>
            </Button>

            {/* Phone Button */}
            <Button
              variant="ghost"
              size="sm"
              className={`hidden md:flex ${
                isScrolled ? 'text-gray-900 hover:text-blue-600' : 'text-white hover:text-blue-200'
              }`}
              onClick={() => window.open('tel:+6281234567890', '_blank')}
            >
              <Phone className="w-4 h-4 mr-1" />
              <span className="text-xs">Call</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className={`lg:hidden ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-2 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive(item.href)
                    ? 'text-red-600 bg-red-50'
                    : 'text-gray-900 hover:text-red-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile Action Buttons */}
            <div className="pt-4 border-t space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start text-green-600 border-green-200 hover:bg-green-50"
                onClick={() => {
                  window.open('https://wa.me/6281234567890', '_blank');
                  setIsMenuOpen(false);
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat WhatsApp
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start text-blue-600 border-blue-200 hover:bg-blue-50"
                onClick={() => {
                  window.open('tel:+6281234567890', '_blank');
                  setIsMenuOpen(false);
                }}
              >
                <Phone className="w-4 h-4 mr-2" />
                Telepon Sekarang
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
