import { Phone, MapPin, Clock, Mail, MessageSquare } from "lucide-react";

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-10 sm:py-12 lg:py-16 bg-gradient-to-b from-white via-gray-50 to-blue-50"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                <div className="text-center mb-6 sm:mb-8 lg:mb-10">
                    <div className="inline-flex items-center justify-center gap-2 mb-3">
                        <div className="w-1 h-6 bg-green-600 rounded-full"></div>
                        <span className="font-semibold text-green-600 text-sm">GET IN TOUCH</span>
                        <div className="w-1 h-6 bg-green-600 rounded-full"></div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                        Contact Us
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
                        We're here to help. Reach out to us for any healthcare queries or to place an order.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

                    {/* Contact Details */}

                    <div className="space-y-4 sm:space-y-5">

                        {/* Phone */}
                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white border-2 border-transparent hover:border-green-200 hover:shadow-lg hover:bg-green-50/50 transition-all duration-300">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 group-hover:scale-110 transition-transform">
                                    <Phone className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                                    Phone
                                </h3>
                                <a href="tel:+917586046517" className="text-gray-600 text-sm break-all hover:text-green-600 transition-colors">
                                    +91 75860 46517
                                </a>
                                <p className="text-xs text-gray-500 mt-1">Available 24/7</p>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white border-2 border-transparent hover:border-blue-200 hover:shadow-lg hover:bg-blue-50/50 transition-all duration-300">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 group-hover:scale-110 transition-transform">
                                    <Mail className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                                    Email
                                </h3>
                                <a href="mailto:info@medicure.com" className="text-gray-600 text-sm break-all hover:text-blue-600 transition-colors">
                                    deymonodip@gamil.com
                                </a>
                                <p className="text-xs text-gray-500 mt-1">We'll respond within 24 hours</p>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white border-2 border-transparent hover:border-purple-200 hover:shadow-lg hover:bg-purple-50/50 transition-all duration-300">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 group-hover:scale-110 transition-transform">
                                    <MapPin className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                                    Address
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Shanti Tower,<br />
                                    Nazrul Pally,<br />
                                    Upper Chelidanga,<br />
                                    S.B. Gorai Road,<br />
                                    Asansol - 713304
                                </p>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white border-2 border-transparent hover:border-orange-200 hover:shadow-lg hover:bg-orange-50/50 transition-all duration-300">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 group-hover:scale-110 transition-transform">
                                    <Clock className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                                    Opening Hours
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Monday - Sunday
                                </p>
                                <p className="text-gray-600 text-sm font-semibold text-green-600">
                                    9:30 AM - 10:00 PM
                                </p>
                            </div>
                        </div>

                        {/* WhatsApp CTA */}
                        <a
                            href="https://wa.me/917586046517"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-6 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-200 text-sm sm:text-base"
                        >
                            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                            Chat on WhatsApp
                        </a>
                    </div>

                    {/* Google Map */}

                    <div className="w-full">
                        <div className="rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow h-[260px] sm:h-[300px] lg:h-[350px] border-4 border-gray-200">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3653.678547387736!2d86.94990907619169!3d23.687450978713386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjPCsDQxJzE0LjgiTiA4NsKwNTcnMDguOSJF!5e0!3m2!1sen!2sin!4v1781346361317!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                className="w-full h-full"
                                loading="lazy"
                                style={{ border: 'none' }}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
