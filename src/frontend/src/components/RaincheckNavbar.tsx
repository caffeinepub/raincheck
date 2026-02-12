import { ShoppingCart, Cloud } from 'lucide-react';

export default function RaincheckNavbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="bg-white/80 backdrop-blur-xl rounded-full shadow-lg border border-sky-100 px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <img 
                src="/assets/generated/raincheck-logo.dim_512x512.png" 
                alt="RainCheck Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xl font-bold text-sky-600">RainCheck</span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#shop" className="text-gray-700 hover:text-sky-600 font-medium transition-colors">
              Shop Rainwear
            </a>
            <a href="#custom" className="text-gray-700 hover:text-sky-600 font-medium transition-colors">
              Custom Lab
            </a>
            <a href="#bulk" className="text-gray-700 hover:text-sky-600 font-medium transition-colors">
              Bulk Order (Osis/Class)
            </a>
          </div>

          {/* Cart Icon with Badge */}
          <button className="relative p-2 hover:bg-sky-50 rounded-full transition-colors">
            <ShoppingCart className="w-6 h-6 text-sky-600" strokeWidth={2} />
            <span className="absolute -top-1 -right-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
