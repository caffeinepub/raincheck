import { ArrowRight } from 'lucide-react';

export default function CategoryGridSection() {
  const categories = [
    {
      title: 'Transparent Aesthetic',
      subtitle: 'Korean style umbrellas',
      image: '/assets/generated/cat-transparent-umbrella.dim_1200x800.png',
      size: 'large',
    },
    {
      title: 'Foldable / Tas Friendly',
      subtitle: 'Compact umbrellas',
      image: '/assets/generated/cat-foldable-umbrella.dim_1200x800.png',
      size: 'medium',
    },
    {
      title: 'Heavy Duty Raincoats',
      subtitle: 'Ponchos/Suits',
      image: '/assets/generated/cat-raincoat.dim_1200x800.png',
      size: 'medium',
    },
    {
      title: 'Shoe Covers',
      subtitle: 'Protect your sneakers',
      image: '/assets/generated/cat-shoe-covers.dim_1200x800.png',
      size: 'small',
    },
  ];

  return (
    <section className="py-20 px-6 bg-sky-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600">
            Find the perfect rain gear for your style
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Large Box - Transparent Aesthetic */}
          <div className="md:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all cursor-pointer">
            <img
              src={categories[0].image}
              alt={categories[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-3xl font-black text-white mb-2">
                {categories[0].title}
              </h3>
              <p className="text-white/90 mb-4 font-medium">
                {categories[0].subtitle}
              </p>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-full flex items-center gap-2 transition-all group-hover:scale-105">
                Shop Now
                <ArrowRight className="w-5 h-5" strokeWidth={3} />
              </button>
            </div>
          </div>

          {/* Medium Box - Foldable */}
          <div className="md:col-span-1 group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all cursor-pointer">
            <img
              src={categories[1].image}
              alt={categories[1].title}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-black text-white mb-1">
                {categories[1].title}
              </h3>
              <p className="text-white/90 text-sm font-medium">
                {categories[1].subtitle}
              </p>
            </div>
          </div>

          {/* Medium Box - Raincoats */}
          <div className="md:col-span-1 group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all cursor-pointer">
            <img
              src={categories[2].image}
              alt={categories[2].title}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-black text-white mb-1">
                {categories[2].title}
              </h3>
              <p className="text-white/90 text-sm font-medium">
                {categories[2].subtitle}
              </p>
            </div>
          </div>

          {/* Small Box - Shoe Covers */}
          <div className="md:col-span-2 lg:col-span-1 group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all cursor-pointer">
            <img
              src={categories[3].image}
              alt={categories[3].title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-black text-white mb-1">
                {categories[3].title}
              </h3>
              <p className="text-white/90 text-sm font-medium">
                {categories[3].subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
