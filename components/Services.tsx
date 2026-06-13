import {
  Pill,
  Scissors,
  HeartPulse,
  TestTube,
  Award,
  Clock,
  Heart,
  Users,
} from "lucide-react";

const services = [
  {
    title: "Medicines",
    description: "Quality medicines from trusted brands.",
    icon: Pill,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Surgical Equipments",
    description: "Essential surgical and medical supplies.",
    icon: Scissors,
    color: "from-green-500 to-green-600",
  },
  {
    title: "Healthcare Products",
    description: "Daily healthcare and wellness products.",
    icon: HeartPulse,
    color: "from-blue-600 to-cyan-500",
  },
  {
    title: "Blood Tests",
    description: "Convenient diagnostic testing services.",
    icon: TestTube,
    color: "from-green-600 to-emerald-500",
  },
];

const highlights = [
  {
    icon: Award,
    title: "Certified",
    description: "ISO Certified Pharmacy"
  },
  {
    icon: Clock,
    title: "24/7 Service",
    description: "Always Available"
  },
  {
    icon: Heart,
    title: "Expert Care",
    description: "Pharmacist Approved"
  },
  {
    icon: Users,
    title: "Community",
    description: "10K+ Happy Customers"
  }
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-blue-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-6 bg-green-600 rounded-full"></div>
            <span className="font-semibold text-green-600 text-sm">OUR SERVICES</span>
            <div className="w-1 h-6 bg-green-600 rounded-full"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
            Comprehensive Healthcare Solutions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            Everything you need for your health and wellness - from medicines to diagnostics
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group relative rounded-2xl bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                <div className="relative p-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white w-7 h-7" />
                  </div>

                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <a href="#contact" className="text-sm font-semibold text-green-600 hover:text-green-700 inline-flex items-center gap-2 transition-colors">
                      Learn More
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Highlights Section */}
        <div className="bg-gradient-to-r from-blue-900 via-green-800 to-blue-800 rounded-3xl p-8 sm:p-12">
          <h3 className="text-white text-2xl sm:text-3xl font-bold text-center mb-10">
            Why Our Customers Trust Us
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => {
              const ItemIcon = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mb-3 mx-auto">
                    <ItemIcon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white text-sm sm:text-base">{item.title}</h4>
                  <p className="text-white/80 text-xs sm:text-sm mt-1">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
