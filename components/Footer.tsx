import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-summit-blue text-summit-white">
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* School Info */}
          <div className="space-y-4 flex-1">
            <div className="flex items-center space-x-2 mb-6">
              <img
                src="/logos/navbar-logo.png"
                alt="Summit Logo"
                className="h-8 w-8 rounded-full object-contain"
              />
              <span className="text-2xl font-bold">Sixth Form Leadership Summit</span>
            </div>
            <p className="text-summit-white/80 leading-relaxed">
              Empowering the next generation of leaders through collaborative governance and innovative thinking.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3 text-summit-white/70">
                <MapPin size={16} />
                <span>Behind Lulu Hypermarket - Al Qusais, Dubai, UAE</span>
              </div>
              <div className="flex items-center space-x-3 text-summit-white/70">
                <Phone size={16} />
                <span>04 706 9000</span>
              </div>
              <div className="flex items-center space-x-3 text-summit-white/70">
                <Mail size={16} />
                <span>admin@dubaischolars.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 flex-1 md:items-end md:text-right">
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#hero" className="text-summit-white/70 hover:text-summit-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#mission" className="text-summit-white/70 hover:text-summit-white transition-colors">
                  Mission Statement
                </a>
              </li>
              <li>
                <a href="#councils" className="text-summit-white/70 hover:text-summit-white transition-colors">
                  Our Councils
                </a>
              </li>
              <li>
                <a href="#initiatives" className="text-summit-white/70 hover:text-summit-white transition-colors">
                  Initiatives
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-summit-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6">
              <a href="#" className="text-summit-white/60 hover:text-summit-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-summit-white/60 hover:text-summit-white transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-summit-white/60 hover:text-summit-white transition-colors text-sm">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}