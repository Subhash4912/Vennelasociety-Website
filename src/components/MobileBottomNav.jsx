import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home,
  Info,
  Sparkles,
  Camera,
  Phone
} from 'lucide-react';

export default function MobileBottomNav() {
  const { i18n } = useTranslation();
  const isTelugu = i18n.language === 'te';
  const location = useLocation();

  const isAboutActive = location.pathname.startsWith('/about');
  const isProgramsActive = location.pathname.startsWith('/programs');
  const isGalleryActive = location.pathname.startsWith('/gallery');
  const isContactActive = location.pathname.startsWith('/contact');

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c3624]/95 text-white backdrop-blur-lg border-t border-emerald-900/80 shadow-[0_-4px_20px_rgba(0,0,0,0.35)] py-1.5 px-2"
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
            {isTelugu ? 'మా గురించి' : 'About'}
          </span>
        </NavLink>

        {/* 3. Programs */}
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

        {/* 4. Gallery */}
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

        {/* 5. Contact */}
        <NavLink
          to="/contact"
          className={() =>
            `flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
              isContactActive
                ? 'text-[#f5be38] font-bold'
                : 'text-cream-200/75 hover:text-white'
            }`
          }
        >
          <Phone className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">
            {isTelugu ? 'సంప్రదించండి' : 'Contact'}
          </span>
        </NavLink>
      </div>
    </nav>
  );
}
