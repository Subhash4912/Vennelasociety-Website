import { useTranslation } from 'react-i18next';
import {
  Compass,
  Target,
  Award,
  Sparkles,
  Quote,
  CheckCircle2,
  MapPin,
  Phone
} from 'lucide-react';
import ScrollRevealText from '../components/ScrollRevealText';

export default function About() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Page Header */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/images/real/subpage-hero-court-arch.jpg"
            alt="Vennela Rural & Urban Development Society, Adoni grassroots field action"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'మా గురించి' : 'About Our Foundation'}
          </span>
          <ScrollRevealText
            as="h1"
            mode="char"
            className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}
          >
            {t('about.title')}
          </ScrollRevealText>
          <ScrollRevealText
            as="p"
            mode="word"
            delay={0.15}
            className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed"
          >
            {t('about.subtitle')}
          </ScrollRevealText>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Founder Image Column */}
          <div className="lg:col-span-5 relative">
            {/* Radiant Ambient Aura */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-gold-500 via-amber-400 to-forest-800 opacity-25 blur-2xl transform -rotate-1" />
            
            {/* Prestigious Gold-Framed Container */}
            <div className="relative p-1.5 rounded-3xl bg-gradient-to-tr from-gold-500 via-amber-400 to-forest-800 shadow-2xl">
              <div className="relative rounded-[22px] overflow-hidden bg-forest-950 aspect-[4/5]">
                <img
                  src="/assets/images/logo/vennela-founder.jpeg"
                  alt="Founder & Social Worker Vennela leading grassroots community development in Andhra Pradesh"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/images/real/vennela-founder.jpeg';
                  }}
                />
                
                {/* Top Floating Award Badge */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-950/90 border border-gold-400/80 text-gold-300 shadow-xl backdrop-blur-md">
                  <Award className="w-4 h-4 text-gold-400" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    {isTelugu ? 'రాష్ట్ర స్థాయి అవార్డు పురస్కార గ్రహీత' : 'State Leadership Honoree'}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-gold-500 text-forest-950 text-xs font-bold uppercase mb-2 shadow-md">
                    {t('founder.role')}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                    {isTelugu ? 'శ్రీమతి బి. ఎలిజబెత్ రాణి, B.A.' : 'B. Elizabeth Rani, B.A.'}
                  </h3>
                  <p className="text-xs sm:text-sm text-gold-200 mt-1 font-medium">
                    {isTelugu ? 'వ్యవస్థాపకురాలు & సామాజిక నాయకురాలు • ఆంధ్రప్రదేశ్' : 'Founder & Grassroots Social Worker • Andhra Pradesh'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Founder Bio & Message Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
                {t('founder.tag')}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-100 border border-forest-300 text-forest-900 text-xs font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-forest-700" />
                <span>{isTelugu ? 'వ్యవస్థాపకురాలి సందేశం' : 'Founder’s Message'}</span>
              </span>
            </div>

            <ScrollRevealText
              as="h2"
              mode="char"
              className={`text-3xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}
            >
              {t('founder.title')}
            </ScrollRevealText>

            <ScrollRevealText
              as="p"
              mode="word"
              delay={0.12}
              className="text-base sm:text-lg text-charcoal-700 leading-relaxed"
            >
              {t('founder.bio_p1')}
            </ScrollRevealText>

            <p className="text-base text-charcoal-700 leading-relaxed">
              {t('founder.bio_p2')}
            </p>

            {/* Founder's Personal Message Quote */}
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-forest-50 to-cream-50 border-l-4 border-gold-500 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-gold-600 font-bold text-xs uppercase tracking-wider">
                <Quote className="w-4 h-4 fill-gold-500 text-gold-500" />
                <span>{isTelugu ? 'వ్యవస్థాపకురాలి వ్యక్తిగత సందేశం' : 'Personal Words from the Founder'}</span>
              </div>
              <p className={`text-base sm:text-lg italic text-forest-950 leading-relaxed ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                {t('founder.quote')}
              </p>
              <p className="text-xs font-bold text-gold-700">
                {t('founder.quote_author')}
              </p>
            </div>

            {/* Official Society Office & Founder Contact Details Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-forest-200 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-forest-900 font-bold text-xs uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-gold-600 shrink-0" />
                <span>{isTelugu ? 'నమోదిత కార్యాలయం & సంప్రదింపుల వివరాలు' : 'Registered Office & Contact Details'}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-charcoal-700 pt-1">
                <div className="space-y-1">
                  <span className="font-bold text-forest-950 block text-[11px] uppercase tracking-wider text-forest-700">
                    {isTelugu ? 'వ్యవస్థాపకురాలు' : 'Founder'}
                  </span>
                  <p className="font-bold text-forest-950 text-sm">
                    {isTelugu ? 'బి. ఎలిజబెత్ రాణి, B.A.' : 'B. Elizabeth Rani, B.A.'}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-bold text-forest-950 block text-[11px] uppercase tracking-wider text-forest-700">
                    {isTelugu ? 'మొబైల్ నంబర్లు' : 'Mobile Numbers'}
                  </span>
                  <div className="flex items-center gap-2 font-bold text-forest-950">
                    <Phone className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                    <a href="tel:+919703644225" className="hover:text-gold-600 transition-colors">
                      9703644225
                    </a>
                    <span className="text-gray-400">/</span>
                    <a href="tel:+916305290228" className="hover:text-gold-600 transition-colors">
                      6305290228
                    </a>
                  </div>
                </div>

                <div className="sm:col-span-2 space-y-1 pt-1 border-t border-forest-100">
                  <span className="font-bold text-forest-950 block text-[11px] uppercase tracking-wider text-forest-700">
                    {isTelugu ? 'నమోదిత చిరునామా' : 'Registered Address'}
                  </span>
                  <p className="leading-relaxed font-medium text-forest-900">
                    {isTelugu
                      ? 'డి.నెం. 21/404/80, ఇందిరానగర్, ఆదోని - 518 301, కర్నూలు జిల్లా, ఆంధ్రప్రదేశ్'
                      : 'D.No. 21/404/80, Indiranagar, Adoni-518 301, Kurnool District, Andhra Pradesh'}
                  </p>
                </div>
              </div>
            </div>

            {/* Key Service Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-forest-100 shadow-sm text-xs font-semibold text-forest-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t('founder.highlights.community')}</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-forest-100 shadow-sm text-xs font-semibold text-forest-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t('founder.highlights.transparency')}</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white border border-forest-100 shadow-sm text-xs font-semibold text-forest-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t('founder.highlights.dedication')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-20 lg:py-28 bg-white border-t border-forest-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              {isTelugu ? 'మా లక్ష్యం & ఆశయం' : 'Vision & Mission'}
            </span>
            <h2 className={`text-3xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {isTelugu ? 'గ్రామీణ వికాస మార్గదర్శక సూత్రాలు' : 'Guiding Principles for Rural Upliftment'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision Card */}
            <div className="p-8 sm:p-12 rounded-3xl bg-cream-50 border border-forest-100 shadow-md hover:shadow-xl transition-shadow duration-300 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-forest-900 text-gold-400 flex items-center justify-center shadow-md">
                  <Compass className="w-7 h-7" />
                </div>
                <h3 className={`text-2xl sm:text-3xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                  {t('about.vision_title')}
                </h3>
                <p className="text-charcoal-700 leading-relaxed text-base sm:text-lg">
                  {t('about.vision_desc')}
                </p>
              </div>
              <div className="pt-4 border-t border-forest-100/60">
                <span className="text-xs font-bold uppercase tracking-wider text-forest-700">
                  {isTelugu ? 'దీర్ఘకాలిక లక్ష్యం' : 'Long-Term Vision'}
                </span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="p-8 sm:p-12 rounded-3xl bg-cream-50 border border-forest-100 shadow-md hover:shadow-xl transition-shadow duration-300 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-forest-900 text-gold-400 flex items-center justify-center shadow-md">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className={`text-2xl sm:text-3xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                  {t('about.mission_title')}
                </h3>
                <p className="text-charcoal-700 leading-relaxed text-base sm:text-lg">
                  {t('about.mission_desc')}
                </p>
              </div>
              <div className="pt-4 border-t border-forest-100/60">
                <span className="text-xs font-bold uppercase tracking-wider text-forest-700">
                  {isTelugu ? 'క్షేత్రస్థాయి కార్యాచరణ' : 'Field Commitment'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
