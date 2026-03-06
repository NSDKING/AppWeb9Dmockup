import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">SB</span>
            </div>
            <span className="font-bold text-2xl text-black">ShoeBox</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-black transition-colors">
              Accueil
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-black transition-colors">
              Boutique
            </Link>
            <Link to="/shop?category=new" className="text-gray-700 hover:text-black transition-colors">
              Nouveautés
            </Link>
            <Link to="/shop?category=promo" className="text-gray-700 hover:text-black transition-colors">
              Promotions
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:block p-2 text-gray-700 hover:text-black transition-colors">
              <Search size={20} />
            </button>
            <Link to="/cart" className="p-2 text-gray-700 hover:text-black transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
            <button 
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link 
                to="/shop" 
                className="text-gray-700 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Boutique
              </Link>
              <Link 
                to="/shop?category=new" 
                className="text-gray-700 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Nouveautés
              </Link>
              <Link 
                to="/shop?category=promo" 
                className="text-gray-700 hover:text-black transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Promotions
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
