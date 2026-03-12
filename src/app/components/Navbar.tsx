import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 shadow-sm bg-white border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <Link to="/" className="flex items-center space-x-2 group">
 
            <span className="font-bold text-2xl text-zinc-900">ShoeBox</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-zinc-600 hover:text-[#c91310] font-medium transition-colors">Accueil</Link>
            <Link to="/shop" className="text-zinc-600 hover:text-[#c91310] font-medium transition-colors">Boutique</Link>
            <Link to="/shop?category=new" className="text-zinc-600 hover:text-[#c91310] font-medium transition-colors">Nouveautés</Link>
            <Link to="/shop?category=promo" className="text-[#c91310] font-semibold">Promotions</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="hidden md:block p-2 text-zinc-500 hover:text-zinc-900 transition-colors">
              <Search size={20} />
            </button>
            <Link to="/cart" className="p-2 text-zinc-900 hover:text-[#c91310] transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-[#c91310] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}