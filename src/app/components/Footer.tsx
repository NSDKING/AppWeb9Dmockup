import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-xl">SB</span>
              </div>
              <span className="font-bold text-2xl">ShoeBox</span>
            </div>
            <p className="text-gray-400 text-sm">
              Votre destination ultime pour les sneakers les plus tendances et exclusives.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Boutique
                </Link>
              </li>
              <li>
                <Link to="/shop?category=new" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Nouveautés
                </Link>
              </li>
              <li>
                <Link to="/shop?category=promo" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Promotions
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">Service client</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Contactez-nous</li>
              <li className="text-gray-400 text-sm">Livraison & Retours</li>
              <li className="text-gray-400 text-sm">Guide des tailles</li>
              <li className="text-gray-400 text-sm">FAQ</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Recevez les dernières nouveautés et offres exclusives.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-2 bg-gray-900 text-white text-sm rounded-l-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-4 py-2 bg-white text-black text-sm font-semibold rounded-r-lg hover:bg-gray-200 transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2026 ShoeBox. Tous droits réservés.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
