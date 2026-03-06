import { ArrowRight, TrendingUp, Package, Award } from 'lucide-react';
import { Link } from 'react-router';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const featuredProducts = [
  {
    id: '1',
    name: 'Air Force Classic',
    brand: 'Nike',
    price: 129,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1631482665588-d3a6f88e65f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNuZWFrZXJzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzI0Nzc3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: false,
  },
  {
    id: '2',
    name: 'Dunk Low Retro',
    brand: 'Nike',
    price: 145,
    image: 'https://images.unsplash.com/photo-1638295403486-803a6bf496a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBuaWtlJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQyMDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: '3',
    name: 'Air Jordan 1 High',
    brand: 'Jordan',
    price: 189,
    image: 'https://images.unsplash.com/photo-1704311875950-c9b90ffc5148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGpvcmRhbiUyMHNuZWFrZXJzfGVufDF8fHx8MTc3MjU0NjQ0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
  },
  {
    id: '4',
    name: 'Samba OG',
    brand: 'Adidas',
    price: 119,
    originalPrice: 139,
    image: 'https://images.unsplash.com/photo-1771781659515-390ea975eefe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwYWRpZGFzJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQ2NDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: false,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-gray-900 to-black flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1634996086190-431e727e490a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMGNvbGxlY3Rpb24lMjB3YWxsfGVufDF8fHx8MTc3MjU0NjQ1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Sneakers Collection"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-white text-5xl md:text-7xl font-bold mb-6">
              Nouvelle Collection
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Printemps 2026
              </span>
            </h1>
            <p className="text-gray-300 text-xl mb-8">
              Découvrez les dernières sneakers tendances et exclusives. 
              Livraison gratuite dès 100€ d'achat.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Découvrir la boutique
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
              <Package className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Livraison Gratuite</h3>
              <p className="text-gray-600 text-sm">
                Livraison offerte dès 100€ d'achat partout en France
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
              <Award className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Authenticité Garantie</h3>
              <p className="text-gray-600 text-sm">
                100% authentique. Chaque produit est vérifié par nos experts
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Retours Faciles</h3>
              <p className="text-gray-600 text-sm">
                30 jours pour changer d'avis. Retours gratuits et sans frais
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-2">Sélection du moment</h2>
            <p className="text-gray-600">Les sneakers les plus populaires cette semaine</p>
          </div>
          <Link
            to="/shop"
            className="hidden md:flex items-center gap-2 text-gray-900 hover:text-gray-700 transition-colors"
          >
            Voir tout
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-gray-900 hover:text-gray-700 transition-colors"
          >
            Voir tout
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative h-[400px] bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-xl mx-auto text-center px-4">
              <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">
                Jusqu'à -50% sur une sélection
              </h2>
              <p className="text-white/90 text-lg mb-8">
                Profitez de nos promotions exclusives sur les plus grandes marques
              </p>
              <Link
                to="/shop?category=promo"
                className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Voir les promotions
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Nos marques partenaires</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {['Nike', 'Adidas', 'Jordan', 'New Balance'].map((brand) => (
            <div
              key={brand}
              className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <span className="text-2xl font-bold text-gray-400">{brand}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
