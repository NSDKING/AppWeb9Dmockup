import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Cart() {
  // Mock cart data - in a real app, this would come from state management
  const cartItems = [
    {
      id: '1',
      name: 'Air Force Classic',
      brand: 'Nike',
      price: 129,
      size: '42',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1631482665588-d3a6f88e65f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNuZWFrZXJzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzI0Nzc3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      id: '2',
      name: 'Air Jordan 1 High',
      brand: 'Jordan',
      price: 189,
      size: '43',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1704311875950-c9b90ffc5148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGpvcmRhbiUyMHNuZWFrZXJzfGVufDF8fHx8MTc3MjU0NjQ0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={48} className="text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Votre panier est vide</h1>
          <p className="text-gray-600 mb-8">
            Découvrez nos sneakers et commencez votre shopping !
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Découvrir la boutique
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Panier ({cartItems.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-gray-300 transition-colors"
            >
              <div className="flex gap-6">
                {/* Product Image */}
                <div className="w-32 h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between mb-2">
                    <div>
                      <p className="text-sm text-gray-500">{item.brand}</p>
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">Taille: {item.size}</p>
                    </div>
                    <button className="text-gray-400 hover:text-red-500 transition-colors h-fit">
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-white rounded transition-colors">
                        <Minus size={16} />
                      </button>
                      <span className="font-semibold w-8 text-center">{item.quantity}</span>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-white rounded transition-colors">
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Price */}
                    <span className="font-bold text-xl">{item.price}€</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Récapitulatif</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Sous-total</span>
                <span className="font-semibold">{subtotal.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Livraison</span>
                <span className="font-semibold">
                  {shipping === 0 ? (
                    <span className="text-green-600">Gratuit</span>
                  ) : (
                    `${shipping.toFixed(2)}€`
                  )}
                </span>
              </div>
              {subtotal < 100 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-800">
                    Plus que {(100 - subtotal).toFixed(2)}€ pour la livraison gratuite !
                  </p>
                </div>
              )}
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">Total</span>
                <span className="font-bold text-2xl">{total.toFixed(2)}€</span>
              </div>
            </div>

            <button className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors mb-4">
              Passer la commande
            </button>

            <Link
              to="/shop"
              className="block text-center text-gray-600 hover:text-black transition-colors"
            >
              Continuer mes achats
            </Link>

            {/* Payment Methods */}
            <div className="mt-8 pt-6 border-t">
              <p className="text-sm text-gray-500 text-center mb-4">Paiement sécurisé</p>
              <div className="flex justify-center gap-3">
                <div className="w-12 h-8 bg-white rounded border flex items-center justify-center text-xs font-semibold">
                  VISA
                </div>
                <div className="w-12 h-8 bg-white rounded border flex items-center justify-center text-xs font-semibold">
                  MC
                </div>
                <div className="w-12 h-8 bg-white rounded border flex items-center justify-center text-xs font-semibold">
                  PP
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
