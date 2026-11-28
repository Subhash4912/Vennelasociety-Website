import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Menu,
  X,
  Heart,
  ChevronDown,
  ChevronRight,
  Globe,
  Phone,
  BookOpen,
  Utensils,
  Home as HomeIcon,
  Sparkles,
  Trees,
  MapPin,
  Users,
  Info,
  Award,
  Target,
  Camera,
  Star
} from 'lucide-react';

export default function Header() {
  const { i18n, t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileGalleryOpen, setMobileGalleryOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [programsDropdownOpen, setProgramsDropdownOpen] = useState(false);
  const [galleryDropdownOpen, setGalleryDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const aboutDropdownRef = useRef(null);
  const programsDropdownRef = useRef(null);
  const galleryDropdownRef = useRef(null);
  const location = useLocation();

  const isTelugu = i18n.language === 'te';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen for open-mobile-sidebar custom event (triggered from bottom nav or anywhere)
  useEffect(() => {
    const handleOpenSidebar = () => setMobileMenuOpen(true);
    window.addEventListener('open-mobile-sidebar', handleOpenSidebar);
    return () => window.removeEventListener('open-mobile-sidebar', handleOpenSidebar);
  }, []);

  // Close menus handler
  const closeMenus = () => {
    setMobileMenuOpen(false);
    setMobileProgramsOpen(false);
    setMobileAboutOpen(false);
    setMobileGalleryOpen(false);
    setAboutDropdownOpen(false);
    setProgramsDropdownOpen(false);
    setGalleryDropdownOpen(false);
  };

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(e.target)) {
        setAboutDropdownOpen(false);
      }
      if (programsDropdownRef.current && !programsDropdownRef.current.contains(e.target)) {
        setProgramsDropdownOpen(false);
      }
      if (galleryDropdownRef.current && !galleryDropdownRef.current.contains(e.target)) {
        setGalleryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleLanguage = () => {
    const nextLang = isTelugu ? 'en' : 'te';
    i18n.changeLanguage(nextLang);
    localStorage.setItem('language', nextLang);
    localStorage.setItem('i18nextLng', nextLang);
  };

  const aboutSubLinks = [
    { to: '/about', label: isTelugu ? 'సంస్థ నేపథ్యం & లక్ష్యం' : 'About Vennela Society', icon: Info, desc: isTelugu ? 'స్థాపన, కార్యాచరణ & విలువలు' : 'Founding story & core mission' },
    { to: '/about#founder', label: isTelugu ? 'వ్యవస్థాపకురాలు వెన్నెల' : 'Meet Founder Vennela', icon: Award, desc: isTelugu ? 'నాయకత్వం & సామాజిక ఆశయం' : 'Grassroots leadership & dedication' },
    { to: '/about#vision', label: isTelugu ? 'ఆశయం & లక్ష్యాలు' : 'Vision, Mission & Values', icon: Target, desc: isTelugu ? 'గ్రామీణ వికాస మార్గదర్శక సూత్రాలు' : 'Guiding principles for rural upliftment' }
  ];

  const programSubLinks = [
    { to: '/programs', label: t('header.programs_menu.all'), icon: Sparkles, desc: isTelugu ? '5 ప్రధాన సేవా విభాగాలు' : 'Overview of all 5 welfare pillars' },
    { to: '/programs/child-education', label: t('header.programs_menu.child_education'), icon: BookOpen, desc: isTelugu ? 'ఉచిత చదువు, పుస్తకాలు & ట్యూషన్' : 'School kits & evening tutoring' },
    { to: '/programs/food-support', label: t('header.programs_menu.food_support'), icon: Utensils, desc: isTelugu ? 'నిత్యాన్నదానం & రేషన్ కిట్స్' : 'Hot meals & monthly grocery kits' },
    { to: '/programs/elderly-care', label: t('header.programs_menu.elderly_care'), icon: HomeIcon, desc: isTelugu ? 'ఆప్యాయతతో కూడిన వృద్ధాశ్రమం' : '24/7 loving old age shelter' },
    { to: '/programs/women-empowerment', label: t('header.programs_menu.women_empowerment'), icon: Sparkles, desc: isTelugu ? 'ఉచిత కుట్టు శిక్షణ & ఉపాధి' : 'Tailoring & vocational skills' },
    { to: '/programs/rural-development', label: t('header.programs_menu.rural_development'), icon: Trees, desc: isTelugu ? 'మంచినీరు & పారిశుధ్యం' : 'Village water & sanitation' }
  ];

  const gallerySubLinks = [
    {
      to: '/gallery',
      label: isTelugu ? 'ఫోటో & వీడియో గ్యాలరీ' : 'Photo & Video Gallery',
      icon: Camera,
      desc: isTelugu ? 'క్షేత్రస్థాయి సేవా చిత్రాలు & వీడియోలు' : 'Visual moments of our rural impact'
    },
    {
      to: '/success-stories',
      label: isTelugu ? 'విజయ గాథలు & స్ఫూర్తి కథనాలు' : 'Success Stories & Impact',
      icon: Star,
      desc: isTelugu ? 'లబ్ధిదారుల నిజ జీవిత విజయ గాథలు' : 'Real life stories of transformed lives'
    }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-xl' : 'shadow-md'}`}>
      {/* ========================================================
          1. TOP UTILITY BAR (Deep Forest Green #0c3624)
          Matches exact design from reference:
          📍 Grassroots Social Welfare Across Andhra Pradesh, India | 👥 Registered Non-Profit Society • 100% Field Action
          📞 Helpline: +91 97036 44225 | Social Icons (FB, YT, WA, LI)
      ======================================================== */}
      <div className="bg-[#0c3624] text-white text-xs border-b border-emerald-900/60 py-1.5 sm:py-2.5 px-2.5 sm:px-5 lg:px-6 2xl:px-8">
        <div className="w-full max-w-[1536px] mx-auto flex items-center justify-between gap-2">
          {/* Left Metadata: Location & Registration */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Andhra Pradesh Location */}
            <div className="flex items-center gap-1 sm:gap-1.5 text-cream-100 font-medium shrink-0">
              <MapPin className="w-3.5 h-3.5 text-[#eab308] fill-[#eab308]/20 shrink-0" />
              <span className="text-[10px] sm:text-xs">
                <span className="sm:hidden font-semibold">
                  {isTelugu ? 'ఆంధ్రప్రదేశ్, భారతదేశం' : 'Andhra Pradesh, India'}
                </span>
                <span className="hidden sm:inline">
                  {isTelugu
                    ? 'ఆంధ్రప్రదేశ్ రాష్ట్రంలో గ్రామీణ సేవా కార్యక్రమాలు'
                    : 'Grassroots Social Welfare Across Andhra Pradesh, India'}
                </span>
              </span>
            </div>

            <span className="text-white/30 hidden md:inline">|</span>

            {/* Non-profit Registry Badge */}
            <div className="hidden md:flex items-center gap-1.5 text-cream-100/90 font-medium">
              <Users className="w-4 h-4 text-[#eab308] shrink-0" />
              <span className="text-[11px] sm:text-xs">
                {isTelugu
                  ? 'నమోదిత సామాజిక సంక్షేమ సంస్థ • 100% ప్రత్యక్ష సేవ'
                  : 'Registered Non-Profit Society • 100% Field Action'}
              </span>
            </div>
          </div>

          {/* Right Metadata: Helpline, Social Circles */}
          <div className="flex items-center gap-2.5 sm:gap-4 ml-auto shrink-0">
            {/* Helpline Phone */}
            <div className="flex items-center gap-1 sm:gap-1.5 text-cream-100 shrink-0">
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#eab308] fill-[#eab308] shrink-0" />
              <span className="hidden sm:inline text-cream-200/80 font-normal">
                {t('header.helpline_label')}
              </span>
              <a
                href="tel:+919703644225"
                className="font-bold text-[10.5px] sm:text-xs text-white hover:text-[#eab308] transition-colors whitespace-nowrap"
              >
                +91 97036 44225
              </a>
            </div>

            <span className="text-white/30 hidden sm:inline">|</span>

            {/* Social Media Circular Buttons (FB, YT, WA, LI) */}
            <div className="hidden sm:flex items-center gap-1.5">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#1877F2] hover:opacity-90 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-sm"
                aria-label="Facebook"
              >
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#FF0000] hover:opacity-90 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-sm"
                aria-label="YouTube"
              >
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919703644225"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#25D366] hover:opacity-90 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-sm"
                aria-label="WhatsApp"
              >
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#0A66C2] hover:opacity-90 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-sm"
                aria-label="LinkedIn"
              >
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>

            {/* Divider */}
            <span className="text-white/30 hidden md:inline">|</span>

            {/* Top Bar Language Switcher Button (Direct toggle as in reference) */}
            <button
              onClick={toggleLanguage}
              type="button"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-gold-400/50 text-cream-100 hover:text-white text-[11px] font-semibold transition-all cursor-pointer shadow-sm hover:border-gold-400 shrink-0"
              title={isTelugu ? 'Switch to English' : 'తెలుగులోకి మార్చండి'}
              aria-label="Toggle language in utility bar"
            >
              <Globe className="w-3 h-3 text-[#eab308] shrink-0" />
              <span className="font-bold text-[#eab308]">
                {isTelugu ? 'English' : 'తెలుగు'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================
          2. MAIN NAVIGATION BAR (Crisp White Background)
          Matches exact design from reference:
          - Official Emblem + Gold divider + Vennela Development (Green) Society (Yellow)
          - Tagline: Together for a Better Tomorrow + curved golden swoosh
          - Green rounded 'Home' button with white icon & text
          - Nav links separated by '|'
          - 'Join Us' white button with green border
          - 'Donate Now' golden yellow pill button with heart & right arrow
          - Watermark graphic of community with raised hands & leaves on right
          - Organic Green & Gold Wave contour on bottom
      ======================================================== */}
      <div className="bg-white relative">
        {/* Soft Green Foliage & Rejoicing Community Silhouettes Watermark (Right Background) */}
        <div className="absolute right-0 top-0 bottom-0 w-80 sm:w-96 pointer-events-none overflow-hidden opacity-25 z-0 select-none">
          <svg
            viewBox="0 0 380 90"
            className="w-full h-full object-cover object-right"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Stylized Leaves and Branches */}
            <path
              d="M380 0C350 20 330 10 300 30C270 50 260 20 230 40C260 45 290 35 320 20C350 10 370 25 380 0Z"
              fill="#10b981"
              fillOpacity="0.35"
            />
            <path
              d="M380 20C360 40 340 30 320 50C300 70 290 40 260 60C280 62 310 50 330 35C350 20 370 35 380 20Z"
              fill="#059669"
              fillOpacity="0.25"
            />
            
            {/* Silhouettes of Celebrating People / Children Raising Hands */}
            {/* Person 1 */}
            <circle cx="280" cy="50" r="5" fill="#047857" />
            <path d="M280 56V72M280 60L272 50M280 60L288 50M280 72L274 88M280 72L286 88" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" />

            {/* Person 2 (Center Rejoicing) */}
            <circle cx="305" cy="42" r="6" fill="#047857" />
            <path d="M305 49V68M305 54L294 40M305 54L316 40M305 68L299 88M305 68L311 88" stroke="#047857" strokeWidth="3" strokeLinecap="round" />

            {/* Person 3 */}
            <circle cx="330" cy="46" r="5.5" fill="#047857" />
            <path d="M330 52V69M330 57L320 44M330 57L340 44M330 69L324 88M330 69L336 88" stroke="#047857" strokeWidth="2.7" strokeLinecap="round" />

            {/* Person 4 */}
            <circle cx="355" cy="48" r="5" fill="#047857" />
            <path d="M355 54V70M355 58L347 47M355 58L363 47M355 70L350 88M355 70L360 88" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        <div className="w-full max-w-[1536px] mx-auto px-3 sm:px-5 xl:px-6 2xl:px-8 py-2 relative z-10">
          <div className="flex items-center justify-between gap-1.5 sm:gap-3 xl:gap-3 2xl:gap-4">
            {/* ========================================================
                A. BRAND & LOGO LOCKUP
                Circular Emblem | Vennela Development (Green) Society (Gold)
                Together for a Better Tomorrow (Italic) + Gold swoosh
            ======================================================== */}
            <Link
              to="/"
              className="flex items-center gap-1.5 sm:gap-2.5 xl:gap-2.5 2xl:gap-3 group shrink-0 focus:outline-none"
              aria-label="Vennela Rural & Urban Development Society, Adoni Home"
            >
              {/* Official Circular Emblem */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 xl:w-12 xl:h-12 2xl:w-15 2xl:h-15 rounded-full bg-white p-0.5 border-2 border-gold-400 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/assets/images/logo/vennela-logo.webp"
                  alt="Vennela Rural & Urban Development Society, Adoni Official Emblem"
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>

              {/* Vertical Gold Divider Line */}
              <div className="w-[1.5px] h-7 sm:h-9 xl:h-9 2xl:h-11 bg-gradient-to-b from-transparent via-gold-400 to-transparent shrink-0" />

              {/* Typography */}
              <div className="flex flex-col text-left shrink-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 leading-none">
                  <span className={`text-[11px] xs:text-xs sm:text-sm xl:text-[15px] 2xl:text-[18px] font-extrabold tracking-tight text-[#0c3624] group-hover:text-forest-800 transition-colors leading-tight ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                    {t('header.brand_line1')}
                  </span>
                  <span className={`text-[10.5px] xs:text-[11.5px] sm:text-sm xl:text-[15px] 2xl:text-[18px] font-extrabold tracking-tight text-[#e5a93c] leading-tight ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                    {t('header.brand_line2')}
                  </span>
                </div>

                {/* Tagline with Golden Curved Swoosh */}
                <div className="relative mt-0.5">
                  <span className="text-[8px] xs:text-[8.5px] sm:text-[9.5px] xl:text-[9.5px] 2xl:text-[11px] font-medium italic text-[#0c3624] tracking-wide block truncate max-w-[170px] xs:max-w-none">
                    {t('header.brand_tagline')}
                  </span>
                  {/* Subtle golden curved swoosh underneath */}
                  <svg
                    className="w-16 xs:w-20 sm:w-24 xl:w-24 2xl:w-32 h-1 sm:h-1.5 text-[#e5a93c] mt-0.5"
                    viewBox="0 0 140 8"
                    fill="none"
                  >
                    <path
                      d="M2 6C40 1.5 95 1.5 138 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </Link>

            {/* ========================================================
                B. CENTER NAVIGATION (Desktop)
                - Home: Deep Green Pill Button with Home Icon & bottom gold accent
                - Dropdowns for About Us, Our Programs, and Gallery (including Success Stories)
                - Perfectly balanced widths to prevent clipping on standard laptop screens
            ======================================================== */}
            <nav className="hidden xl:flex items-center gap-1 xl:gap-1.5 2xl:gap-2.5 text-[#1f2421] text-[12.5px] 2xl:text-[14px] font-medium whitespace-nowrap">
              {/* Home Pill Button */}
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 xl:px-3.5 2xl:px-4 py-1.5 2xl:py-2 rounded-xl flex items-center gap-1.5 font-bold transition-all shadow-sm whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0c3624] text-white border-b-2 border-[#e5a93c] shadow-emerald-950/20'
                      : 'text-[#0c3624] hover:bg-forest-50 hover:text-forest-900'
                  }`
                }
              >
                <HomeIcon className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
                <span>{t('header.home')}</span>
              </NavLink>

              {/* About Us Dropdown */}
              <div className="relative shrink-0" ref={aboutDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setAboutDropdownOpen(!aboutDropdownOpen);
                    setProgramsDropdownOpen(false);
                    setGalleryDropdownOpen(false);
                  }}
                  onMouseEnter={() => setAboutDropdownOpen(true)}
                  className={`flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 py-1.5 2xl:py-2 rounded-lg transition-colors cursor-pointer font-semibold whitespace-nowrap ${
                    location.pathname.startsWith('/about')
                      ? 'text-[#0c3624] font-bold underline decoration-[#e5a93c] decoration-2 underline-offset-4'
                      : 'text-[#1f2421] hover:text-[#0c3624]'
                  }`}
                  aria-expanded={aboutDropdownOpen}
                >
                  <span>{t('header.about')}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${aboutDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {aboutDropdownOpen && (
                  <div
                    onMouseLeave={() => setAboutDropdownOpen(false)}
                    className="absolute left-0 mt-1 w-72 bg-white rounded-2xl shadow-2xl border border-gold-400/30 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    <div className="p-2 border-b border-gray-100 mb-1">
                      <p className="text-[11px] font-bold text-gold-600 uppercase tracking-wider">
                        {isTelugu ? 'సంస్థ నేపథ్యం' : 'Society Leadership'}
                      </p>
                    </div>
                    {aboutSubLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setAboutDropdownOpen(false)}
                          className="flex items-start gap-3 p-2 rounded-xl hover:bg-forest-50 text-charcoal-800 transition-colors group"
                        >
                          <div className="p-2 rounded-lg bg-forest-100 text-[#0c3624] group-hover:bg-[#0c3624] group-hover:text-gold-300 transition-colors mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-charcoal-900 group-hover:text-[#0c3624]">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-charcoal-500 leading-tight mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Subtle Divider (hidden on tight xl, visible on 2xl) */}
              <span className="text-gray-300/80 font-light select-none px-0.5 hidden 2xl:inline">|</span>

              {/* Our Programs Dropdown */}
              <div className="relative shrink-0" ref={programsDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setProgramsDropdownOpen(!programsDropdownOpen);
                    setAboutDropdownOpen(false);
                    setGalleryDropdownOpen(false);
                  }}
                  onMouseEnter={() => setProgramsDropdownOpen(true)}
                  className={`flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 py-1.5 2xl:py-2 rounded-lg transition-colors cursor-pointer font-semibold whitespace-nowrap ${
                    location.pathname.startsWith('/programs')
                      ? 'text-[#0c3624] font-bold underline decoration-[#e5a93c] decoration-2 underline-offset-4'
                      : 'text-[#1f2421] hover:text-[#0c3624]'
                  }`}
                  aria-expanded={programsDropdownOpen}
                >
                  <span>{t('header.programs')}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${programsDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {programsDropdownOpen && (
                  <div
                    onMouseLeave={() => setProgramsDropdownOpen(false)}
                    className="absolute left-0 mt-1 w-80 bg-white rounded-2xl shadow-2xl border border-gold-400/30 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    <div className="p-2 border-b border-gray-100 mb-1">
                      <p className="text-[11px] font-bold text-gold-600 uppercase tracking-wider">
                        {isTelugu ? 'సేవా కార్యక్రమాలు' : 'Social Welfare Programs'}
                      </p>
                    </div>
                    {programSubLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setProgramsDropdownOpen(false)}
                          className="flex items-start gap-3 p-2 rounded-xl hover:bg-forest-50 text-charcoal-800 transition-colors group"
                        >
                          <div className="p-2 rounded-lg bg-forest-100 text-[#0c3624] group-hover:bg-[#0c3624] group-hover:text-gold-300 transition-colors mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-charcoal-900 group-hover:text-[#0c3624]">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-charcoal-500 leading-tight mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Gallery & Success Stories Dropdown (Consolidated into Gallery to free up space) */}
              <div className="relative shrink-0" ref={galleryDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setGalleryDropdownOpen(!galleryDropdownOpen);
                    setAboutDropdownOpen(false);
                    setProgramsDropdownOpen(false);
                  }}
                  onMouseEnter={() => setGalleryDropdownOpen(true)}
                  className={`flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 py-1.5 2xl:py-2 rounded-lg transition-colors cursor-pointer font-semibold whitespace-nowrap ${
                    location.pathname.startsWith('/gallery') || location.pathname.startsWith('/success-stories')
                      ? 'text-[#0c3624] font-bold underline decoration-[#e5a93c] decoration-2 underline-offset-4'
                      : 'text-[#1f2421] hover:text-[#0c3624]'
                  }`}
                  aria-expanded={galleryDropdownOpen}
                >
                  <span>{t('header.gallery')}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${galleryDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {galleryDropdownOpen && (
                  <div
                    onMouseLeave={() => setGalleryDropdownOpen(false)}
                    className="absolute left-0 mt-1 w-72 bg-white rounded-2xl shadow-2xl border border-gold-400/30 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    <div className="p-2 border-b border-gray-100 mb-1">
                      <p className="text-[11px] font-bold text-gold-600 uppercase tracking-wider">
                        {isTelugu ? 'దృశ్య & విజయ సమాహారం' : 'Impact & Visuals'}
                      </p>
                    </div>
                    {gallerySubLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setGalleryDropdownOpen(false)}
                          className="flex items-start gap-3 p-2 rounded-xl hover:bg-forest-50 text-charcoal-800 transition-colors group"
                        >
                          <div className="p-2 rounded-lg bg-forest-100 text-[#0c3624] group-hover:bg-[#0c3624] group-hover:text-gold-300 transition-colors mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-charcoal-900 group-hover:text-[#0c3624]">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-charcoal-500 leading-tight mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Contact & Volunteer */}
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-2 xl:px-2.5 2xl:px-3 py-1.5 2xl:py-2 rounded-lg transition-colors font-semibold whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#0c3624] font-bold underline decoration-[#e5a93c] decoration-2 underline-offset-4'
                      : 'text-[#1f2421] hover:text-[#0c3624]'
                  }`
                }
              >
                <span className="2xl:hidden">{isTelugu ? 'సంప్రదించండి' : 'Contact'}</span>
                <span className="hidden 2xl:inline">{t('header.contact')}</span>
              </NavLink>
            </nav>

            {/* ========================================================
                C. RIGHT ACTIONS
                1. 'తెలుగు / English' Language Toggle Button (Compact on xl, Full on 2xl)
                2. 'Donate Now' Golden Yellow Pill Button with Heart & Arrow (100% visible, fully padded, never clipped)
                3. Mobile Menu Toggle
            ======================================================== */}
            <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-2 2xl:gap-3 shrink-0">
              {/* Telugu / English Language Switcher Button */}
              <button
                onClick={toggleLanguage}
                type="button"
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2 xl:px-2.5 2xl:px-3.5 py-1.5 sm:py-2 2xl:py-2.5 rounded-full border border-[#0c3624] sm:border-2 bg-white hover:bg-forest-50 text-[#0c3624] font-bold text-[11px] sm:text-xs transition-all shadow-sm cursor-pointer hover:border-forest-800 shrink-0 whitespace-nowrap"
                title={isTelugu ? 'Switch to English' : 'తెలుగులోకి మార్చండి'}
                aria-label="Toggle language between Telugu and English"
              >
                <Globe className="w-3.5 h-3.5 text-[#0c3624] shrink-0" />
                <span className="2xl:hidden font-extrabold text-[11px]">
                  {isTelugu ? 'EN' : 'తెలుగు'}
                </span>
                <span className="hidden 2xl:inline-flex items-center gap-1 font-bold tracking-tight shrink-0 text-xs">
                  <span className={isTelugu ? 'text-[#0c3624] font-extrabold' : 'text-gray-400 font-normal'}>
                    తెలుగు
                  </span>
                  <span className="text-gray-300 font-light">/</span>
                  <span className={!isTelugu ? 'text-[#0c3624] font-extrabold' : 'text-gray-400 font-normal'}>
                    English
                  </span>
                </span>
              </button>

              {/* Donate Now Button (Hidden on Mobile, Visible on Tablet & Desktop with guaranteed full padding & visibility) */}
              <Link
                to="/donate"
                className="hidden sm:inline-flex items-center gap-1.5 sm:gap-2 px-3.5 xl:px-4 2xl:px-5 py-1.5 sm:py-2 2xl:py-2.5 rounded-full bg-gradient-to-r from-[#f5be38] to-[#e5a93c] hover:from-[#e5a93c] hover:to-[#d4982f] text-[#0c3624] font-black text-xs sm:text-xs 2xl:text-sm tracking-tight shadow-md shadow-amber-400/25 hover:shadow-lg transition-all shrink-0 whitespace-nowrap cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#0c3624] text-[#0c3624] shrink-0" />
                <span className="shrink-0">{t('header.donate')}</span>
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3] text-[#0c3624] shrink-0" />
              </Link>

              {/* Mobile Menu Button - Clearly Labeled "Menu" so users know it opens the Sidebar */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="xl:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-forest-50 hover:bg-forest-100 border border-[#0c3624]/20 text-[#0c3624] font-bold text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500 shrink-0 cursor-pointer shadow-sm"
                aria-label="Open Mobile Navigation Sidebar"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5 text-[#0c3624] shrink-0" />
                <span className="hidden xs:inline font-bold text-[11px] text-[#0c3624] tracking-tight">
                  {isTelugu ? 'మెనూ' : 'Menu'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            D. BOTTOM DECORATIVE ORGANIC WAVE
            Matches exact green curving wave with golden top stroke
        ======================================================== */}
        <div className="absolute top-full left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.12)]">
          <svg
            viewBox="0 0 1440 24"
            className="w-full h-3 sm:h-4.5 text-[#0c3624]"
            preserveAspectRatio="none"
          >
            {/* Deep Green Curving Wave Fill */}
            <path
              d="M0 0C320 18 640 22 960 10C1200 2 1360 14 1440 6V24H0V0Z"
              fill="currentColor"
            />
            {/* Golden Yellow Top Curve Accent Line */}
            <path
              d="M0 0C320 18 640 22 960 10C1200 2 1360 14 1440 6"
              stroke="#e5a93c"
              strokeWidth="3.5"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* ========================================================
          3. FULL SLIDE-OVER MOBILE NAVIGATION SIDEBAR
          Slides in from the right with frosted dark backdrop
          Contains every single page of the website with clear icons & actions
      ======================================================== */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 z-[100] flex justify-end">
          {/* Frosted Dark Backdrop Overlay */}
          <div
            onClick={closeMenus}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
            aria-hidden="true"
          />

          {/* Slide-Over Sidebar Panel */}
          <div className="relative w-[85%] max-w-sm h-full bg-[#0c3624] text-white shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300 border-l border-emerald-800/80">
            {/* Sidebar Top Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/15 bg-emerald-950/90 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-white p-0.5 border-2 border-gold-400 overflow-hidden shrink-0 flex items-center justify-center shadow-md">
                  <img
                    src="/assets/images/logo/vennela-logo.webp"
                    alt="Vennela Rural & Urban Development Society, Adoni Emblem"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <div className="flex flex-col leading-tight">
                    <span className={`text-xs font-bold text-white leading-tight ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                      {t('header.brand_line1')}
                    </span>
                    <span className="text-[11px] font-bold text-gold-400 leading-tight">
                      {t('header.brand_line2')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-400/20 border border-gold-400/40 text-[9px] font-bold text-gold-300">
                      <MapPin className="w-2.5 h-2.5 text-gold-400 shrink-0" />
                      <span>{isTelugu ? 'ఆదోని, ఆంధ్రప్రదేశ్' : 'Adoni, Andhra Pradesh'}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={closeMenus}
                className="p-1.5 rounded-xl bg-white/10 text-cream-200 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Close Navigation Sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation Links */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-gold-400 pb-1 border-b border-white/10">
                <span>{isTelugu ? 'అన్ని పేజీల జాబితా' : 'All Website Pages'}</span>
                <span className="text-[10px] text-emerald-300 font-normal">100% Field Action</span>
              </div>

              <div className="space-y-1">
                {/* 1. Home */}
                <NavLink
                  to="/"
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-3 ${
                      isActive ? 'bg-gold-500 text-forest-950 font-bold shadow-md' : 'text-cream-100 hover:bg-white/10'
                    }`
                  }
                >
                  <HomeIcon className="w-4 h-4 shrink-0" />
                  <span>{t('header.home')}</span>
                </NavLink>

                {/* 2. About Us with Accordion */}
                <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5">
                  <div className="flex items-center justify-between px-3 py-2.5">
                    <NavLink
                      to="/about"
                      onClick={closeMenus}
                      className={({ isActive }) =>
                        `text-sm font-semibold flex items-center gap-2.5 ${
                          isActive ? 'text-gold-400 font-bold' : 'text-cream-100 hover:text-gold-300'
                        }`
                      }
                    >
                      <Info className="w-4 h-4 text-gold-400 shrink-0" />
                      <span>{t('header.about')}</span>
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                      className="p-1 text-gold-400 hover:text-white"
                      aria-label="Toggle About Submenu"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileAboutOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {mobileAboutOpen && (
                    <div className="px-2 pb-2 space-y-1 bg-forest-900/60 pt-1 border-t border-white/5">
                      {aboutSubLinks.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={closeMenus}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-forest-200 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2"
                        >
                          <item.icon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{item.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Our Programs with Full Submenu */}
                <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5">
                  <div className="flex items-center justify-between px-3 py-2.5">
                    <NavLink
                      to="/programs"
                      onClick={closeMenus}
                      className={({ isActive }) =>
                        `text-sm font-semibold flex items-center gap-2.5 ${
                          isActive ? 'text-gold-400 font-bold' : 'text-cream-100 hover:text-gold-300'
                        }`
                      }
                    >
                      <Sparkles className="w-4 h-4 text-gold-400 shrink-0" />
                      <span>{t('header.programs')}</span>
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileProgramsOpen(!mobileProgramsOpen)}
                      className="p-1 text-gold-400 hover:text-white"
                      aria-label="Toggle Programs Submenu"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileProgramsOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {mobileProgramsOpen && (
                    <div className="px-2 pb-2 space-y-1 bg-forest-900/60 pt-1 border-t border-white/5">
                      {programSubLinks.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={closeMenus}
                          className={({ isActive }) =>
                            `px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 ${
                              isActive ? 'bg-gold-500/20 text-gold-300 font-bold border border-gold-400/30' : 'text-forest-200 hover:text-white hover:bg-white/10'
                            }`
                          }
                        >
                          <item.icon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{item.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. Gallery & Success Stories */}
                <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5">
                  <div className="flex items-center justify-between px-3 py-2.5">
                    <NavLink
                      to="/gallery"
                      onClick={closeMenus}
                      className={({ isActive }) =>
                        `text-sm font-semibold flex items-center gap-2.5 ${
                          isActive ? 'text-gold-400 font-bold' : 'text-cream-100 hover:text-gold-300'
                        }`
                      }
                    >
                      <Camera className="w-4 h-4 text-gold-400 shrink-0" />
                      <span>{t('header.gallery')}</span>
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileGalleryOpen(!mobileGalleryOpen)}
                      className="p-1 text-gold-400 hover:text-white"
                      aria-label="Toggle Gallery Submenu"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileGalleryOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {mobileGalleryOpen && (
                    <div className="px-2 pb-2 space-y-1 bg-forest-900/60 pt-1 border-t border-white/5">
                      {gallerySubLinks.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={closeMenus}
                          className={({ isActive }) =>
                            `px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 ${
                              isActive ? 'bg-gold-500/20 text-gold-300 font-bold border border-gold-400/30' : 'text-forest-200 hover:text-white hover:bg-white/10'
                            }`
                          }
                        >
                          <item.icon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{item.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>

                {/* 6. Success Stories Link Directly */}
                <NavLink
                  to="/success-stories"
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-3 ${
                      isActive ? 'bg-gold-500 text-forest-950 font-bold shadow-md' : 'text-cream-100 hover:bg-white/10'
                    }`
                  }
                >
                  <Star className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>{t('header.stories')}</span>
                </NavLink>

                {/* 7. Contact & Volunteer */}
                <NavLink
                  to="/contact"
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-3 ${
                      isActive ? 'bg-gold-500 text-forest-950 font-bold shadow-md' : 'text-cream-100 hover:bg-white/10'
                    }`
                  }
                >
                  <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>{t('header.contact')}</span>
                </NavLink>

                {/* 8. Donate Us */}
                <NavLink
                  to="/donate"
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl text-sm font-bold transition-colors flex items-center gap-3 ${
                      isActive ? 'bg-gold-500 text-forest-950 font-black shadow-md' : 'text-gold-300 hover:bg-white/10'
                    }`
                  }
                >
                  <Heart className="w-4 h-4 fill-gold-400 text-gold-400 shrink-0" />
                  <span>{t('header.donate')}</span>
                </NavLink>
              </div>
            </div>

            {/* Pinned Bottom Actions in Sidebar */}
            <div className="p-4 bg-emerald-950 border-t border-white/15 space-y-2.5 shrink-0">
              <Link
                to="/donate"
                onClick={closeMenus}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#f5be38] to-[#e5a93c] text-[#0c3624] font-black text-sm shadow-lg cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <Heart className="w-4 h-4 fill-[#0c3624] text-[#0c3624]" />
                <span>{t('header.donate')}</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </Link>

              {/* Telugu / English Language Switcher in Mobile Sidebar */}
              <button
                onClick={() => {
                  toggleLanguage();
                }}
                type="button"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-[#0c3624] font-bold text-xs hover:bg-forest-50 transition-colors cursor-pointer shadow-sm"
              >
                <Globe className="w-3.5 h-3.5 text-[#0c3624]" />
                <span className="flex items-center gap-1.5 font-bold tracking-tight">
                  <span className={isTelugu ? 'text-[#0c3624] font-extrabold' : 'text-gray-400 font-normal'}>
                    తెలుగు
                  </span>
                  <span className="text-gray-300 font-light">/</span>
                  <span className={!isTelugu ? 'text-[#0c3624] font-extrabold' : 'text-gray-400 font-normal'}>
                    English
                  </span>
                </span>
              </button>

              <a
                href="tel:+919703644225"
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/10 text-cream-100 font-medium text-xs hover:bg-white/20 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>+91 97036 44225 ({t('header.helpline_label')})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}