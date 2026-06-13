import {
  Pill,
  HeartPulse,
  TestTube,
  Scissors,
  Check,
} from "lucide-react";

function ServiceCard({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="group rounded-2xl bg-white p-4 sm:p-6 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-green-100">
      <div className="mb-4 text-green-600 text-5xl sm:text-6xl flex justify-center transform group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      <h3 className="font-semibold text-gray-900 text-center text-sm sm:text-base">
        {title}
      </h3>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:py-20">

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-2">

          {/* Left */}
          <div className="flex flex-col justify-center">

            <div className="inline-flex items-center gap-2 w-fit mb-4">
              <div className="w-1 h-6 bg-green-600 rounded-full"></div>
              <p className="font-bold text-green-600 text-sm sm:text-base">
                TRUSTED HEALTHCARE
              </p>
            </div>

            <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-blue-900 leading-tight">
              Your Health,
              <span className="text-transparent bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text"> Our Priority</span>
            </h1>

            <p className="mt-4 sm:mt-6 text-gray-600 text-base sm:text-lg max-w-lg">
              Premium medicines, surgical equipment, and healthcare products for your complete wellness journey.
            </p>

            <div className="mt-8 sm:mt-10 space-y-3">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm sm:text-base text-gray-700">Genuine & Certified Products</span>
                </div>

                <ul className="ml-8 list-disc list-inside space-y-1">
                  <li className="text-sm sm:text-base text-gray-700">Medicines</li>
                  <li className="text-sm sm:text-base text-gray-700">Healthcare Products</li>
                  <li className="text-sm sm:text-base text-gray-700">Surgical Equipment</li>
                </ul>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Expert Pharmacist Consultation</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Fast & Reliable Service</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm sm:text-base text-gray-700">Doctors Available</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="tel:+917586046517"
                className="rounded-full bg-gradient-to-r from-green-600 to-green-500 px-6 sm:px-8 py-3 sm:py-4 text-white font-semibold text-center hover:shadow-lg hover:scale-105 transition-all active:scale-95 duration-200"
              >
                📞 Call Now
              </a>

              <a
                href="#contact"
                className="rounded-full border-2 border-blue-700 bg-white px-6 sm:px-8 py-3 sm:py-4 text-blue-700 font-semibold text-center hover:bg-blue-50 hover:shadow-lg transition-all duration-200"
              >
                Contact Us
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-green-600">24/7</div>
                <p className="text-xs sm:text-sm text-gray-600">Available</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-700">10K+</div>
                <p className="text-xs sm:text-sm text-gray-600">Happy Customers</p>
              </div>
            </div>
          </div>

          {/* Right - Service Cards */}

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5 place-items-center">

            <ServiceCard
              title="Medicines"
              icon={<Pill size={32} className="sm:w-10 sm:h-10" />}
            />

            <ServiceCard
              title="Surgical Equipment"
              icon={<Scissors size={32} className="sm:w-10 sm:h-10" />}
            />

            <ServiceCard
              title="Healthcare Products"
              icon={<HeartPulse size={32} className="sm:w-10 sm:h-10" />}
            />

            <ServiceCard
              title="Blood Tests"
              icon={<TestTube size={32} className="sm:w-10 sm:h-10" />}
            />

          </div>

        </div>
      </div>
    </section>
  );
}
