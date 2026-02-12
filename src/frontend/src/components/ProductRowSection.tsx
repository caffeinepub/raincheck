import { ShoppingCart } from 'lucide-react';

export default function ProductRowSection() {
  const products = [
    {
      name: 'Clear Dome Umbrella',
      category: 'Umbrellas',
      price: 'Rp 89.000',
      color: 'sky',
    },
    {
      name: 'Compact Foldable',
      category: 'Umbrellas',
      price: 'Rp 65.000',
      color: 'indigo',
    },
    {
      name: 'Golf Umbrella XL',
      category: 'Umbrellas',
      price: 'Rp 125.000',
      color: 'sky',
    },
    {
      name: 'Poncho Raincoat',
      category: 'Raincoats',
      price: 'Rp 95.000',
      color: 'yellow',
    },
    {
      name: 'Rain Suit Set',
      category: 'Raincoats',
      price: 'Rp 175.000',
      color: 'indigo',
    },
    {
      name: 'Custom Print Service',
      category: 'Custom Printing',
      price: 'From Rp 50.000',
      color: 'yellow',
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'sky':
        return 'bg-sky-100 text-sky-700';
      case 'indigo':
        return 'bg-indigo-100 text-indigo-700';
      case 'yellow':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section id="shop" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600">
            Scroll to explore our collection
          </p>
        </div>

        {/* Horizontal Scrollable Row */}
        <div className="overflow-x-auto pb-4 -mx-6 px-6">
          <div className="flex gap-6 min-w-max">
            {products.map((product, index) => (
              <div
                key={index}
                className="w-80 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden group"
              >
                {/* Product Image Placeholder */}
                <div className={`h-64 ${getColorClasses(product.color)} flex items-center justify-center relative overflow-hidden`}>
                  <div className="text-6xl font-black opacity-20 group-hover:scale-110 transition-transform">
                    {product.name.charAt(0)}
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-gray-900">
                    {product.category}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-black text-sky-600 mb-4">
                    {product.price}
                  </p>
                  <button className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-all hover:scale-105">
                    <ShoppingCart className="w-5 h-5" strokeWidth={2} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
