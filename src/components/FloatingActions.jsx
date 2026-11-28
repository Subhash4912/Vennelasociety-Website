import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, ArrowUp } from 'lucide-react';

export default function FloatingActions() {
  const { i18n } = useTranslation();
  const isTelugu = i18n.language === 'te';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past 160px
      setScrolled(window.scrollY > 160);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check initial position
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ========================================================
          1. LEFT FLOATING ACTIONS: WhatsApp & Quick Donate
          Slides out smoothly from the left screen edge when scrolling down
          Retracts back off-screen when back at the top
      ======================================================== */}
      <div
        className={`fixed left-2.5 sm:left-4 bottom-[72px] md:bottom-8 z-40 flex flex-col items-start gap-2.5 transition-all duration-500 ease-out select-none ${
          scrolled
            ? 'translate-x-0 opacity-100 pointer-events-auto'
            : '-translate-x-32 opacity-0 pointer-events-none'
        }`}
        aria-hidden={!scrolled}
      >
        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/919703644225?text=Hello%20Vennela%20Rural%20%26%20Urban%20Development%20Society,%20Adoni,%20I%20would%20like%20to%20know%20more%20about%20your%20social%20initiatives."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-xl shadow-emerald-950/25 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all group border border-white/20"
          aria-label="Chat with Vennela Rural & Urban Development Society, Adoni on WhatsApp"
          title="WhatsApp Helpline: +91 97036 44225"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
          </svg>
          <span className="text-xs font-bold tracking-tight pr-0.5">WhatsApp</span>
        </a>

        {/* Floating Quick Donate Button */}
        <Link
          to="/donate"
          className="flex items-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full bg-gradient-to-r from-[#f5be38] to-[#e5a93c] hover:from-[#e5a93c] hover:to-[#d4982f] text-[#0c3624] font-black text-xs shadow-xl shadow-amber-500/35 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all group whitespace-nowrap border border-amber-300"
          aria-label={isTelugu ? 'విరాళం ఇవ్వండి' : 'Donate Now'}
          title={isTelugu ? 'విరాళం ఇవ్వండి' : 'Donate Now'}
        >
          <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#0c3624] text-[#0c3624] shrink-0 animate-pulse" />
          <span className="font-extrabold pr-0.5">
            {isTelugu ? 'విరాళం' : 'Donate'}
          </span>
        </Link>
      </div>

      {/* ========================================================
          2. RIGHT FLOATING ACTION: Scroll-to-Top Arrow
          Appears when scrolling down past 160px
          Fades out when at the top
      ======================================================== */}
      <button
        type="button"
        onClick={scrollToTop}
        className={`fixed right-2.5 sm:right-4 bottom-[72px] md:bottom-8 z-40 p-2.5 sm:p-3 rounded-full bg-[#0c3624] hover:bg-[#134932] text-gold-400 hover:text-white border-2 border-gold-400 shadow-xl shadow-black/35 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400 ${
          scrolled
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-75 pointer-events-none'
        }`}
        aria-label={isTelugu ? 'పైకి వెళ్లండి' : 'Scroll back to top'}
        title={isTelugu ? 'పైకి వెళ్లండి' : 'Back to Top'}
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
      </button>
    </>
  );
}
