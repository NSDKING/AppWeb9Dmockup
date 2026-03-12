import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const slides = [
  {
    title: "Nouvelle Collection",
    subtitle: "Printemps 2026",
    description: "Découvrez les dernières sneakers tendances et exclusives. Livraison gratuite dès 100€.",
    buttonText: "Découvrir la boutique",
    link: "/shop?category=new",
    image: "https://images.unsplash.com/photo-1634996086190-431e727e490a?q=80&w=1080",
    gradient: "bg-white/80 text-black"
  },
  {
    title: "Les Plus Populaires",
    subtitle: "Must-Have 2026",
    description: "Les modèles qui font vibrer la culture sneaker cette saison. Ne passez pas à côté.",
    buttonText: "Voir les best-sellers",
    link: "/shop?category=popular",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1080",
    gradient: "bg-white/80 text-black"
  },
  {
    title: "Promotions d'Hiver",
    subtitle: "Jusqu'à -50%",
    description: "C'est le moment de craquer. Profitez de prix exceptionnels sur une sélection de marques.",
    buttonText: "Profiter des offres",
    link: "/shop?category=promo",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1080",
    gradient: "from-green-400 to-emerald-600"
  }
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-play every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);
 
  return (
    <section className="relative h-[600px] bg-zinc-50 overflow-hidden group">
      {slides.map((slide, index) => (
        <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
          
          {/* Overlay plus clair pour le Light Mode */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-white/20 z-10" /> 
            <img src={slide.image} className="w-full h-full object-cover" alt={slide.title} />
          </div>

          <div className="relative z-20 h-full max-w-7xl mx-auto px-4 flex items-center">
            <div className={`max-w-2xl transition-all duration-700 transform ${index === current ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
              <h1 className="text-zinc-900 text-5xl md:text-7xl font-black mb-6 leading-tight">
                {slide.title}
                <span className="block bg-gradient-to-r from-[#c91310] to-red-400 bg-clip-text text-transparent">
                  {slide.subtitle}
                </span>
              </h1>
              <p className="text-zinc-600 text-xl mb-8 font-medium">{slide.description}</p>
              
              <Link
                to={slide.link}
                className="inline-flex items-center gap-2 bg-red-500 text-white px-8 py-4 rounded-lg font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                {slide.buttonText}
                <ArrowRight size={20} className="text-[#c91310]" />
              </Link>
            </div>
          </div>
        </div>
      ))}
      
      {/* Indicateurs en rouge pour le mode clair */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {slides.map((_, index) => (
          <button key={index} onClick={() => setCurrent(index)} className={`h-1.5 rounded-full transition-all ${index === current ? "bg-[#c91310] w-8" : "bg-zinc-300 w-4"}`} />
        ))}
      </div>
    </section>
  );
}