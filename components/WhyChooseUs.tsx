import {
  BadgeCheck,
  ShieldCheck,
  HeartHandshake,
  Wallet,
  Zap,
  Globe,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    title: "Genuine Products",
    icon: BadgeCheck,
    description: "100% Authentic & certified medicines"
  },
  {
    title: "Trusted Healthcare",
    icon: ShieldCheck,
    description: "Licensed & regulated pharmacy"
  },
  {
    title: "Expert Support",
    icon: HeartHandshake,
    description: "Professional pharmacist guidance"
  },
  {
    title: "Affordable Prices",
    icon: Wallet,
    description: "Best value for your money"
  },
  {
    title: "Fast Delivery",
    icon: Zap,
    description: "Quick service & delivery"
  },
  {
    title: "Reliable Service",
    icon: TrendingUp,
    description: "Consistent quality always"
  },
  {
    title: "Easy Access",
    icon: Globe,
    description: "Online & offline availability"
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-green-50 via-blue-50 to-green-50"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
            <span className="font-semibold text-blue-600 text-sm">WHY CHOOSE US</span>
            <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
            What Makes Medicure Special
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            We're committed to providing you with the best healthcare experience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-blue-100"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-green-600 rounded-t-2xl"></div>

                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-blue-100 to-green-100 mb-4 group-hover:from-blue-600 group-hover:to-green-600 transition-all duration-300">
                  <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-2">
                  {feature.title}
                </h3>

                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

        {/* Stats Section */}
        <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white text-center shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl sm:text-4xl font-bold mb-2">500+</div>
            <p className="text-blue-100 text-sm sm:text-base">Premium Products</p>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 sm:p-8 text-white text-center shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl sm:text-4xl font-bold mb-2">10K+</div>
            <p className="text-green-100 text-sm sm:text-base">Satisfied Customers</p>
          </div>
          <div className="bg-gradient-to-br from-blue-700 to-green-700 rounded-2xl p-6 sm:p-8 text-white text-center shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl sm:text-4xl font-bold mb-2">15+</div>
            <p className="text-white/80 text-sm sm:text-base">Years Experience</p>
          </div>
        </div>
      </div>

    </section>
  );
}
