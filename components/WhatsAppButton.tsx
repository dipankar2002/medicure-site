import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917586046517"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-emerald-600 text-white p-3 sm:p-4 rounded-full shadow-lg sm:shadow-2xl hover:shadow-green-500/50 z-40 hover:scale-125 active:scale-90 transition-all duration-200 animate-bounce"
    >
      <MessageCircle size={24} className="sm:w-7 sm:h-7" />
    </a>
  );
}
