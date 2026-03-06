import { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useSearchParams } from 'react-router';

const allProducts = [
  {
    id: '1',
    name: 'Air Force Classic',
    brand: 'Nike',
    price: 129,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1631482665588-d3a6f88e65f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNuZWFrZXJzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzI0Nzc3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: false,
    category: 'promo',
  },
  {
    id: '2',
    name: 'Dunk Low Retro',
    brand: 'Nike',
    price: 145,
    image: 'https://images.unsplash.com/photo-1638295403486-803a6bf496a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBuaWtlJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQyMDE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
    category: 'new',
  },
  {
    id: '3',
    name: 'Air Jordan 1 High',
    brand: 'Jordan',
    price: 189,
    image: 'https://images.unsplash.com/photo-1704311875950-c9b90ffc5148?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGpvcmRhbiUyMHNuZWFrZXJzfGVufDF8fHx8MTc3MjU0NjQ0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
    category: 'new',
  },
  {
    id: '4',
    name: 'Samba OG',
    brand: 'Adidas',
    price: 119,
    originalPrice: 139,
    image: 'https://images.unsplash.com/photo-1771781659515-390ea975eefe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwYWRpZGFzJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQ2NDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: false,
    category: 'promo',
  },
  {
    id: '5',
    name: '550 Vintage',
    brand: 'New Balance',
    price: 135,
    image: 'https://images.unsplash.com/photo-1771049873881-45b23a2e9847?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBzdHJlZXR3ZWFyJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQ2NDUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
    category: 'new',
  },
  {
    id: '6',
    name: 'Forum Low',
    brand: 'Adidas',
    price: 109,
    image: 'https://images.unsplash.com/photo-1746206434527-b02438fc36af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHJ1bm5pbmclMjBzbmVha2Vyc3xlbnwxfHx8fDE3NzI1NDY0NTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: false,
    category: 'all',
  },
  {
    id: '7',
    name: 'Court Vision Low',
    brand: 'Nike',
    price: 99,
    originalPrice: 129,
    image: 'https://images.unsplash.com/photo-1704556904519-2e8b62311840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBiYXNrZXRiYWxsJTIwc25lYWtlcnN8ZW58MXx8fHwxNzcyNTQ2NDUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: false,
    category: 'promo',
  },
  {
    id: '8',
    name: 'ZX 2K Boost',
    brand: 'Adidas',
    price: 149,
    image: 'https://images.unsplash.com/photo-1772116278423-732c1f32c1a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBhdGhsZXRpYyUyMHNob2VzfGVufDF8fHx8MTc3MjU0NjQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    isNew: true,
    category: 'new',
  },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Filter products
  const filteredProducts = allProducts.filter((product) => {
    if (category !== 'all' && product.category !== category && product.category !== 'all') {
      return false;
    }
    if (selectedBrand !== 'all' && product.brand.toLowerCase() !== selectedBrand) {
      return false;
    }
    if (priceRange === 'under100' && product.price >= 100) {
      return false;
    }
    if (priceRange === '100to150' && (product.price < 100 || product.price > 150)) {
      return false;
    }
    if (priceRange === 'over150' && product.price <= 150) {
      return false;
    }
    return true;
  });

  const getCategoryTitle = () => {
    switch (category) {
      case 'new':
        return 'Nouveautés';
      case 'promo':
        return 'Promotions';
      default:
        return 'Toutes les sneakers';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{getCategoryTitle()}</h1>
        <p className="text-gray-600">{filteredProducts.length} produits disponibles</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0`}>
          <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold flex items-center gap-2">
                <Filter size={20} />
                Filtres
              </h2>
              <button
                onClick={() => {
                  setSelectedBrand('all');
                  setPriceRange('all');
                }}
                className="text-sm text-gray-600 hover:text-black"
              >
                Réinitialiser
              </button>
            </div>

            {/* Brand Filter */}
            <div className="mb-6">
              <h3 className="font-medium mb-3">Marque</h3>
              <div className="space-y-2">
                {['all', 'nike', 'adidas', 'jordan', 'new balance'].map((brand) => (
                  <label key={brand} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="brand"
                      value={brand}
                      checked={selectedBrand === brand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="w-4 h-4 text-black"
                    />
                    <span className="ml-2 text-sm capitalize">
                      {brand === 'all' ? 'Toutes les marques' : brand}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="font-medium mb-3">Prix</h3>
              <div className="space-y-2">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value="all"
                    checked={priceRange === 'all'}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-4 h-4 text-black"
                  />
                  <span className="ml-2 text-sm">Tous les prix</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value="under100"
                    checked={priceRange === 'under100'}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-4 h-4 text-black"
                  />
                  <span className="ml-2 text-sm">Moins de 100€</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value="100to150"
                    checked={priceRange === '100to150'}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-4 h-4 text-black"
                  />
                  <span className="ml-2 text-sm">100€ - 150€</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value="over150"
                    checked={priceRange === 'over150'}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-4 h-4 text-black"
                  />
                  <span className="ml-2 text-sm">Plus de 150€</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg"
            >
              <Filter size={18} />
              {showFilters ? 'Masquer les filtres' : 'Afficher les filtres'}
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Aucun produit ne correspond à vos critères.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
