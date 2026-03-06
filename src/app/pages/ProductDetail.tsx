import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { Heart, ShoppingCart, Truck, Shield, RefreshCw, ChevronLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const products = [
  {
    id: '1',
    name: 'Air Force Classic',
    brand: 'Nike',
    price: 129,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1631482665588-d3a6f88e65f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNuZWFrZXJzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzI0Nzc3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'La Nike Air Force 1 est une icône intemporelle du streetwear. Conçue à l\'origine pour le basketball, elle est devenue un incontournable de la culture urbaine. Son design épuré et sa construction premium en font une sneaker polyvalente qui s\'adapte à tous les styles.',
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: '2',
    name: 'Dunk Low Retro',
    brand: 'Nike',
    price: 145,
    image: 'https://images.unsplash.com/photo-1638295403486-803a6bf496a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBuaWtlJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQyMDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'La Nike Dunk Low Retro revisite un classique du basketball des années 80 avec des couleurs audacieuses. Cette version rouge éclatante est parfaite pour ceux qui veulent se démarquer tout en restant fidèles à l\'héritage Nike.',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
  },
  {
    id: '3',
    name: 'Air Jordan 1 High',
    brand: 'Jordan',
    price: 189,
    image: 'https://images.unsplash.com/photo-1704311875950-c9b90ffc5148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGpvcmRhbiUyMHNuZWFrZXJzfGVufDF8fHx8MTc3MjU0NjQ0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'L\'Air Jordan 1 High est plus qu\'une sneaker, c\'est une légende. Inspirée par Michael Jordan lui-même, cette chaussure emblématique combine style, performance et histoire. Un must-have pour tout collectionneur.',
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: '4',
    name: 'Samba OG',
    brand: 'Adidas',
    price: 119,
    originalPrice: 139,
    image: 'https://images.unsplash.com/photo-1771781659515-390ea975eefe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwYWRpZGFzJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQ2NDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'La Samba OG d\'Adidas est un classique intemporel inspiré du football. Son design épuré et son confort exceptionnel en font une paire parfaite pour le quotidien. La version bleue apporte une touche de modernité à ce modèle vintage.',
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
  },
];

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string>('');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link to="/shop" className="text-blue-600 hover:underline">
            Retour à la boutique
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8 transition-colors"
      >
        <ChevronLeft size={20} />
        Retour à la boutique
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden sticky top-24 h-fit">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-6">
            <p className="text-gray-600 mb-2">{product.brand}</p>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold">{product.price}€</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">
                    {product.originalPrice}€
                  </span>
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Size Selection */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Sélectionner une taille</h3>
              <button className="text-sm text-gray-600 hover:text-black underline">
                Guide des tailles
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 px-4 border-2 rounded-lg font-semibold transition-all ${
                    selectedSize === size
                      ? 'border-black bg-black text-white'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 mb-8">
            <button
              className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedSize}
            >
              <ShoppingCart size={20} />
              Ajouter au panier
            </button>
            <button className="w-full border-2 border-black py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <Heart size={20} />
              Ajouter aux favoris
            </button>
          </div>

          {/* Features */}
          <div className="border-t pt-8 space-y-4">
            <div className="flex items-start gap-3">
              <Truck className="text-gray-600 flex-shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-semibold mb-1">Livraison gratuite</h4>
                <p className="text-sm text-gray-600">
                  Livraison offerte dès 100€ d'achat. Livraison standard en 3-5 jours.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="text-gray-600 flex-shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-semibold mb-1">Retours gratuits</h4>
                <p className="text-sm text-gray-600">
                  Vous avez 30 jours pour changer d'avis. Retours gratuits et sans frais.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="text-gray-600 flex-shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-semibold mb-1">Authenticité garantie</h4>
                <p className="text-sm text-gray-600">
                  100% authentique. Chaque produit est vérifié par nos experts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
