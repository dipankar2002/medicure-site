export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-blue-900 via-blue-900 to-gray-900 text-white overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-green-600"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
          
          {/* Brand Section */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              MEDICURE
            </h2>
            <p className="text-green-300 text-sm mb-3">
              Healthcare Excellence
            </p>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
              Your trusted pharmacy partner for quality medicines and healthcare solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm sm:text-base">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-blue-100 hover:text-green-400 text-xs sm:text-sm transition-colors">Home</a>
              </li>
              <li>
                <a href="#services" className="text-blue-100 hover:text-green-400 text-xs sm:text-sm transition-colors">Services</a>
              </li>
              <li>
                <a href="#about" className="text-blue-100 hover:text-green-400 text-xs sm:text-sm transition-colors">About</a>
              </li>
              <li>
                <a href="#contact" className="text-blue-100 hover:text-green-400 text-xs sm:text-sm transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm sm:text-base">Services</h3>
            <ul className="space-y-2">
              <li className="text-blue-100 text-xs sm:text-sm">Medicines</li>
              <li className="text-blue-100 text-xs sm:text-sm">Surgical Equipment</li>
              <li className="text-blue-100 text-xs sm:text-sm">Blood Tests</li>
              <li className="text-blue-100 text-xs sm:text-sm">Healthcare Products</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm sm:text-base">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a href="tel:+917586046517" className="text-blue-100 hover:text-green-400 text-xs sm:text-sm transition-colors">
                  📞 +91 75860 46517
                </a>
              </li>
              <li>
                <a href="mailto:info@medicure.com" className="text-blue-100 hover:text-green-400 text-xs sm:text-sm transition-colors">
                  ✉️ info@medicure.com
                </a>
              </li>
              <li className="text-blue-100 text-xs sm:text-sm">
                🕐 24/7 Available
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-blue-700 my-6 sm:my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm">
          <p className="text-blue-100">
            © {currentYear} Medicure. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-blue-100 hover:text-green-400 transition-colors">Privacy</a>
            <span className="text-blue-700">•</span>
            <a href="#" className="text-blue-100 hover:text-green-400 transition-colors">Terms</a>
            <span className="text-blue-700">•</span>
            <a href="#" className="text-blue-100 hover:text-green-400 transition-colors">Support</a>
          </div>
        </div>

        {/* Brand tagline */}
        <p className="text-center text-green-300 text-xs sm:text-sm mt-6 italic">
          "Your Health is Our Mission"
        </p>
      </div>
    </footer>
  );
}
