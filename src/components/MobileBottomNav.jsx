import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home,
  Info,
  Heart,
  Sparkles,
  Camera
} from 'lucide-react';

export default function MobileBottomNav() {
  const { i18n } = useTranslation();
  const isTelugu = i18n.language === 'te';
  const location = useLocation();

  const isAboutActive = location.pathname.startsWith('/about');
  const isProgramsActive = location.pathname.startsWith('/programs');
  const isGalleryActive = location.pathname.startsWith('/gallery') || location.pathname.startsWith('/success-stories');

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c3624]/95 text-white backdrop-blur-lg border-t border-emerald-900/80 shadow-[0_-4px_20px_rgba(0,0,0,0.35)] py-1 px-2"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* 1. Home */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
              isActive
                ? 'text-[#f5be38] font-bold'
                : 'text-cream-200/75 hover:text-white'
            }`
          }
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">
            {isTelugu ? 'హోమ్' : 'Home'}
          </span>
        </NavLink>

        {/* 2. About Us */}
        <NavLink
          to="/about"
          className={() =>
            `flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
              isAboutActive
                ? 'text-[#f5be38] font-bold'
                : 'text-cream-200/75 hover:text-white'
            }`
          }
        >
          <Info className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">
            {isTelugu ? 'మా గురించి' : 'About Us'}
          </span>
        </NavLink>

        {/* 3. Donate Now (Center Floating Highlight) */}
        <Link
          to="/donate"
          className="flex flex-col items-center justify-center -mt-3.5 p-2 sm:p-2.5 rounded-full bg-gradient-to-r from-[#f5be38] to-[#e5a93c] text-[#0c3624] shadow-lg shadow-amber-500/40 border-2 border-white/90 hover:scale-105 active:scale-95 transition-transform shrink-0"
          aria-label={isTelugu ? 'విరాళం ఇవ్వండి' : 'Donate Now'}
          title={isTelugu ? 'విరాళం ఇవ్వండి' : 'Donate Now'}
        >
          <Heart className="w-5 h-5 fill-[#0c3624] text-[#0c3624]" />
          <span className="text-[9.5px] font-black leading-tight mt-0.5">
            {isTelugu ? 'విరాళం' : 'Donate'}
          </span>
        </Link>

        {/* 4. Programs */}
        <NavLink
          to="/programs"
          className={() =>
            `flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
              isProgramsActive
                ? 'text-[#f5be38] font-bold'
                : 'text-cream-200/75 hover:text-white'
            }`
          }
        >
          <Sparkles className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">
            {isTelugu ? 'కార్యక్రమాలు' : 'Programs'}
          </span>
        </NavLink>

        {/* 5. Gallery */}
        <NavLink
          to="/gallery"
          className={() =>
            `flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
              isGalleryActive
                ? 'text-[#f5be38] font-bold'
                : 'text-cream-200/75 hover:text-white'
            }`
          }
        >
          <Camera className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">
            {isTelugu ? 'గ్యాలరీ' : 'Gallery'}
          </span>
        </NavLink>
      </div>
    </nav>
  );
}
