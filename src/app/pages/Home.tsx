import { ArrowRight, TrendingUp, Package, Award } from 'lucide-react';
import { Link } from 'react-router';
import { ProductCard } from '../components/ProductCard';
import { HeroCarousel } from '../components/HeroCarousel';

import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Navbar } from '../components/Navbar';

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
    <div className="bg-white min-h-screen font-sans selection:bg-[#EAFF00] selection:text-black">
      <HeroCarousel />

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="group p-8 rounded-3xl bg-zinc-50 border border-zinc-100 hover:border-[#c91310]/30 transition-all">
            <div className="w-14 h-14 bg-[#c91310] rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-red-200">
              <Package size={28} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-2 italic">Livraison Express</h3>
            <p className="text-zinc-500">Offerte dès 100€ d'achat. Recevez vos pépites en 48h maximum.</p>
          </div>

          <div className="group p-8 rounded-3xl bg-zinc-50 border border-zinc-100 hover:border-[#c91310]/30 transition-all">
            <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-zinc-200">
              <Award size={28} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-2 italic">Authenticité Check</h3>
            <p className="text-zinc-500">Chaque paire est minutieusement inspectée par nos experts certifiés.</p>
          </div>

          <div className="group p-8 rounded-3xl bg-zinc-50 border border-zinc-100 hover:border-[#c91310]/30 transition-all">
            <div className="w-14 h-14 bg-[#EAFF00] rounded-2xl flex items-center justify-center text-black mb-6 shadow-lg shadow-lime-100">
              <TrendingUp size={28} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-2 italic">Hype du moment</h3>
            <p className="text-zinc-500">Accédez aux sorties limitées et aux dernières collaborations exclusives.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-5xl font-black text-zinc-900 tracking-tighter uppercase italic">Drops récents</h2>
            <p className="text-zinc-500 font-medium">Ne manquez pas les dernières paires arrivées en stock.</p>
          </div>
          <Link to="/shop" className="hidden md:flex items-center gap-2 text-[#c91310] font-black hover:translate-x-2 transition-transform">
            VOIR TOUT <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-100 mb-4 relative">
                {product.isNew && (
                  <span className="absolute top-4 left-4 z-10 bg-[#EAFF00] text-black text-[10px] font-black px-3 py-1 rounded-full uppercase italic">New Drop</span>
                )}
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  <ProductCard size={20} className="text-[#c91310]" />
                </button>
              </div>
              <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">{product.brand}</p>
              <h3 className="text-zinc-900 font-bold text-lg">{product.name}</h3>
              <div className="flex items-center gap-3">
                <span className="text-[#c91310] font-black text-xl">{product.price}€</span>
                {product.originalPrice && (
                  <span className="text-zinc-300 line-through text-sm font-medium">{product.originalPrice}€</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banner Promotion */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="relative h-[450px] bg-zinc-900 rounded-[40px] overflow-hidden flex items-center justify-center text-center px-6">
          <div className="absolute inset-0 opacity-40">
            <img src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1080" className="w-full h-full object-cover" alt="Banner" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-white text-5xl md:text-7xl font-black mb-6 italic leading-none">DESTOCKAGE <br /> <span className="text-[#EAFF00]">SNEAKERS</span></h2>
            <p className="text-zinc-300 text-xl mb-10 font-medium">Jusqu'à -50% sur Nike, Jordan et Adidas. <br /> Stocks limités, premier arrivé, premier servi.</p>
            <Link to="/shop?category=promo" className="inline-flex items-center gap-3 bg-[#c91310] text-white px-12 py-5 rounded-2xl font-black shadow-2xl shadow-red-900/40 hover:bg-red-700 transition-all">
              EN PROFITER MAINTENANT <ArrowRight size={22} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Simple */}
      <footer className="border-t border-zinc-100 py-12 text-center">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-zinc-900 rounded flex items-center justify-center">
             <span className="text-[#EAFF00] font-bold text-xs">SB</span>
          </div>
          <span className="font-black text-xl tracking-tighter">SHOEBOX</span>
        </div>
        <p className="text-zinc-400 text-sm">© 2026 ShoeBox Ltd. Tous droits réservés.</p>
      </footer>
    </div>
    );
}