import { Cloud, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'raincheck-app';

  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Cloud className="w-8 h-8 text-sky-400" strokeWidth={2} />
              <span className="text-2xl font-black">RainCheck</span>
            </div>
            <p className="text-gray-400 mb-4">
              Aesthetic rainwear for Gen Z students. Stay dry, stay stylish.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-sky-500 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" strokeWidth={2} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-sky-500 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" strokeWidth={2} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-sky-500 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-sky-400 transition-colors">Umbrellas</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Raincoats</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Custom Printing</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Bulk Orders</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-sky-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} RainCheck. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm">
            Built with ❤️ using{' '}
            <a 
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:text-sky-300 transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
