import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Heart,
  ShieldCheck,
  Award,
  Compass,
  Users,
  Sparkles,
  ArrowRight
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
                    {isTelugu ? 'ఉత్తమ నాయకత్వ పురస్కారం' : 'Best Leadership Award'}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-gold-500 text-forest-950 text-xs font-bold uppercase mb-2 shadow-md">
                    {t('founder.role')}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                    {isTelugu ? 'శ్రీమతి వెన్నెలా' : 'Smt. Vennela'}
                  </h3>
                  <p className="text-xs sm:text-sm text-gold-200 mt-1 font-medium">
                    {isTelugu ? 'ఆంధ్రప్రదేశ్ గ్రామీణ సమాజ సేవకు అంకితం' : 'Dedicated to Rural Andhra Pradesh Community'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
                {t('founder.tag')}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-100 border border-forest-300 text-forest-900 text-xs font-bold shadow-sm">
                <Award className="w-3.5 h-3.5 text-forest-700" />
                <span>{isTelugu ? 'రాష్ట్ర స్థాయి అవార్డు పురస్కార గ్రహీత' : 'State Leadership Honoree'}</span>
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

            <div className="p-6 rounded-2xl bg-forest-50 border-l-4 border-gold-500 shadow-sm">
              <p className={`text-base italic text-forest-900 leading-relaxed ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                {t('founder.quote')}
              </p>
              <p className="mt-2 text-xs font-bold text-gold-700">
                {t('founder.quote_author')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-16 bg-white border-y border-forest-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 sm:p-10 rounded-3xl bg-cream-50 border border-forest-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className={`text-2xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                {t('about.vision_title')}
              </h3>
              <p className="text-charcoal-700 leading-relaxed">
                {t('about.vision_desc')}
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-cream-50 border border-forest-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className={`text-2xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                {t('about.mission_title')}
              </h3>
              <p className="text-charcoal-700 leading-relaxed">
                {t('about.mission_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <ScrollRevealText
            as="h2"
            mode="char"
            className={`text-3xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}
          >
            {t('about.values_title')}
          </ScrollRevealText>
          <ScrollRevealText
            as="p"
            mode="word"
            delay={0.15}
            className="text-charcoal-600 text-base"
          >
            {t('about.commitment_desc')}
          </ScrollRevealText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { key: 'compassion', icon: Heart },
            { key: 'transparency', icon: ShieldCheck },
            { key: 'community', icon: Users },
            { key: 'sustainability', icon: Sparkles },
            { key: 'dignity', icon: Award }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className="p-8 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-3 card-hover"
              >
                <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-forest-950">
                  {t(`about.values.${item.key}.title`)}
                </h3>
                <p className="text-sm text-charcoal-600 leading-relaxed">
                  {t(`about.values.${item.key}.desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparency & Legal Note */}
      <section className="py-12 bg-forest-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <ShieldCheck className="w-10 h-10 text-gold-400 mx-auto" />
          <h3 className="text-xl font-bold text-gold-300">
            {isTelugu ? 'పారదర్శక సమాజ సేవ పట్ల మా నిబద్ధత' : 'Our Commitment to Complete Public Trust'}
          </h3>
          <p className="text-sm text-forest-200 leading-relaxed max-w-3xl mx-auto">
            {isTelugu
              ? 'వెన్నెలా డెవలప్‌మెంట్ సొసైటీ ఆంధ్రప్రదేశ్‌లో నిరుపేదల సంక్షేమం కోసం 100% పారదర్శకతతో పనిచేస్తుంది. ప్రతి కార్యక్రమం సమాజ శ్రేయస్సే లక్ష్యంగా క్షేత్రస్థాయిలో కొనసాగుతుంది.'
              : 'Vennela Rural & Urban Development Society, Adoni operates with 100% grassroots transparency and dedication to empowering communities across Andhra Pradesh. Every initiative is guided by compassion, dignity, and real ground impact.'}
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold-500 text-forest-950 font-bold text-xs uppercase tracking-wider hover:bg-gold-400 transition-colors"
            >
              <span>{isTelugu ? 'మా సేవా కేంద్రాన్ని సందర్శించండి' : 'Visit Our Operational Centers'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
