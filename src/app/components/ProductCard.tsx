import { Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  isNew?: boolean;
}

export function ProductCard({ id, name, brand, price, originalPrice, image, isNew }: ProductCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <div className="group relative">
      <Link to={`/product/${id}`} className="block">
        <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {isNew && (
              <span className="bg-black text-white px-3 py-1 rounded-full text-xs font-semibold">
                NOUVEAU
              </span>
            )}
            {discount > 0 && (
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                -{discount}%
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors">
              <Heart size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-sm text-gray-500">{brand}</p>
          <h3 className="font-semibold text-gray-900">{name}</h3>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">{price}€</span>
            {originalPrice && (
              <span className="text-gray-400 line-through text-sm">{originalPrice}€</span>
            )}
          </div>
        </div>
      </Link>

      <button className="mt-4 w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
        <ShoppingCart size={18} />
        Ajouter au panier
      </button>
    </div>
  );
}
