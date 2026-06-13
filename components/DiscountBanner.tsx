export default function DiscountBanner() {
  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-600 to-blue-700"></div>

          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

          {/* Content */}
          <div className="relative p-8 sm:p-12 lg:p-16 text-center text-white">
            <div className="inline-flex items-center justify-center gap-2 mb-4">
              <span className="text-3xl sm:text-4xl">🎉</span>
              <span className="font-bold text-base sm:text-lg">SPECIAL OFFER</span>
              <span className="text-3xl sm:text-4xl">🎉</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-3 leading-tight">
              UP TO <span className="text-yellow-300">20% OFF</span>
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-6 max-w-2xl mx-auto">
              On All Medicines & Healthcare Products
            </p>

            <p className="text-white/80 text-sm sm:text-base">
              Limited time offer! Don't miss out on great savings for your health
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+917586046517"
                className="inline-block bg-white text-green-700 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all hover:scale-105 duration-200"
              >
                Claim Your Discount
              </a>
              <a
                href="#contact"
                className="inline-block bg-white/20 border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white/30 transition-all hover:scale-105 duration-200 backdrop-blur"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
