import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 hero-gradient" />
      
      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight">
              Don't Let Rain Ruin Your Outfit.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Aesthetic Umbrellas & Raincoats for Campus Commutes. Custom prints available!
            </p>
            <button className="group bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2">
              Shop Essentials
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </button>
          </div>

          {/* Right: Hero Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="/assets/generated/hero-rainwear-illustration.dim_1600x1000.png" 
                alt="Stylish rainwear" 
                className="w-full h-auto"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full blur-2xl opacity-50" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-sky-400 rounded-full blur-2xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
}
