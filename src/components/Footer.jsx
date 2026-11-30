import { useTranslation } from 'react-i18next';
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  MessageCircle
} from 'lucide-react';
import FolkArtBanner from './FolkArtBanner';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Handcrafted Terracotta Folk-Art Banner (Continuous Community Procession) */}
      <FolkArtBanner />

      <footer className="bg-[#082619] text-white pt-10 pb-24 md:pb-10 border-t border-emerald-900/60 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ========================================================
              CLEAN FOOTER: VENNELA FOUNDATION NAME, LOGO & CONTACT ONLY
          ======================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-white/10">
            {/* Logo & Vennela Foundation Name */}
            <div className="md:col-span-6 flex items-center gap-4">
              <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white p-1 border-2 border-gold-400 shadow-lg flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/assets/images/logo/vennela-logo.webp"
                  alt="Vennela Rural & Urban Development Society, Adoni Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className={`text-xl sm:text-2xl font-bold text-cream-100 leading-tight ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                  {t('header.brand_line1')} <span className="text-[#e5a93c]">{t('header.brand_line2')}</span>
                </h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gold-400/20 border border-gold-400/40 text-xs font-bold text-gold-300">
                    <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                    <span>{isTelugu ? 'ఆదోని, ఆంధ్రప్రదేశ్, భారతదేశం' : 'Adoni, Andhra Pradesh, India'}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Details & Founder */}
            <div className="md:col-span-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-white/10">
                <h4 className="text-xs sm:text-sm font-bold text-gold-400 uppercase tracking-wider">
                  {t('footer.contact_info')}
                </h4>
                <span className="text-[11px] font-semibold text-gold-300 bg-forest-900/80 px-2.5 py-0.5 rounded-full border border-gold-400/30">
                  {isTelugu ? 'వ్యవస్థాపకురాలు: బి. ఎలిజబెత్ రాణి, B.A.' : 'Founder: B. Elizabeth Rani, B.A.'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-forest-200">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                  <div className="flex flex-wrap items-center gap-1.5 font-semibold">
                    <a href="tel:+919703644225" className="hover:text-gold-300 transition-colors">
                      97036 44225
                    </a>
                    <span className="text-gray-400">/</span>
                    <a href="tel:+916305290228" className="hover:text-gold-300 transition-colors">
                      63052 90228
                    </a>
                  </div>
                </div>

                <a
                  href="https://wa.me/919703644225"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-gold-300 transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>WhatsApp: +91 97036 44225</span>
                </a>

                <a
                  href="mailto:1979.rani@gmail.com"
                  className="flex items-center gap-2.5 hover:text-gold-300 transition-colors group"
                >
                  <Mail className="w-4 h-4 text-gold-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="truncate">1979.rani@gmail.com</span>
                </a>

                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{t('contact_page.address_value')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright, Developed By Credit & Back to Top */}
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-forest-300 text-center md:text-left">
            <div className="space-y-1">
              <p>
                © {CURRENT_YEAR} {isTelugu ? 'వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని. సర్వహక్కులు ప్రత్యేకించబడినవి.' : 'Vennela Rural & Urban Development Society, Adoni. All Rights Reserved.'}
              </p>
              <p className="text-[11.5px] text-forest-300/90 flex items-center justify-center md:justify-start gap-1 flex-wrap">
                <span>{isTelugu ? 'రూపకల్పన & నిర్వహణ: ' : 'Developed by '}</span>
                <a
                  href="https://www.makshglobalnetworks.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-400 hover:text-gold-300 font-bold underline underline-offset-2 transition-colors hover:scale-105 inline-block"
                >
                  Maksh Global Network
                </a>
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest-900/90 hover:bg-gold-500 hover:text-forest-950 text-cream-100 border border-white/10 transition-all cursor-pointer shadow-md hover:scale-105"
              aria-label="Scroll back to top"
            >
              <span>{isTelugu ? 'పైకి వెళ్లండి' : 'Back to Top'}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
