import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProgramSubNav from '../components/ProgramSubNav';
import {
  Sparkles,
  Heart,
  MapPin,
  Camera,
  Scissors
} from 'lucide-react';

export default function WomenEmpowerment() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner with Authentic Fieldwork Photo */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/assets/images/real/women-tailoring-training-center.jpg"
            alt="Vennela Society Women Vocational Tailoring Academy"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'నైపుణ్య వికాసం & జీవనోపాధి' : 'Vocational Skill Center'}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('programs.women_empowerment')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {isTelugu
              ? 'గ్రామీణ మహిళలకు ఉచిత కుట్టు శిక్షణ, కుట్టుమిషన్ల అందజేత మరియు స్వయం ఉపాధి మార్గదర్శకత్వం ద్వారా ఆర్థిక సాధికారత.'
              : 'Transforming rural women into self-reliant entrepreneurs through certified tailoring courses, sewing machine distribution, and micro-savings guidance.'}
          </p>
        </div>
      </section>

      {/* Sticky Program Navigation Bar */}
      <ProgramSubNav />

      {/* Main Content & Curriculum */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
              <img
                src="/assets/images/real/women-tailoring-training-center.jpg"
                alt="Rural women learning tailoring on sewing machines in vocational training center"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-950/85 text-gold-300 text-xs font-semibold backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>{isTelugu ? 'ఉచిత కుట్టు శిక్షణ & వృత్తి విద్యా కేంద్రం' : 'Tailoring Academy Vocational Center'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              <Scissors className="w-4 h-4 text-forest-700" />
              <span>{isTelugu ? 'ఆర్థిక స్వావలంబన' : 'Economic Self-Reliance'}</span>
            </div>
            <h2 className={`text-2xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {t('women_section.title')}
            </h2>
            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
              {t('women_section.desc')}
            </p>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-forest-100 shadow-sm">
                <h4 className="text-base font-bold text-forest-950">
                  {t('women_section.feature1_title')}
                </h4>
                <p className="text-sm text-charcoal-600 mt-1">
                  {t('women_section.feature1_desc')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-forest-100 shadow-sm">
                <h4 className="text-base font-bold text-forest-950">
                  {t('women_section.feature2_title')}
                </h4>
                <p className="text-sm text-charcoal-600 mt-1">
                  {t('women_section.feature2_desc')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-forest-100 shadow-sm">
                <h4 className="text-base font-bold text-forest-950">
                  {t('women_section.feature3_title')}
                </h4>
                <p className="text-sm text-charcoal-600 mt-1">
                  {t('women_section.feature3_desc')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Authentic Fieldwork Photo Gallery for Women Empowerment */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Camera className="w-5 h-5 text-gold-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-forest-950 font-display">
              {isTelugu ? 'మహిళా సాధికారత క్షేత్ర చిత్రాలు — వాస్తవ దృశ్యాలు' : 'Fieldwork in Action — Women Empowerment Gallery'}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/women-tailoring-training-center.jpg"
                alt="Women learning tailoring in vocational training academy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'మహిళా ఉచిత కుట్టు శిక్షణ కేంద్రం' : 'Vocational Tailoring Academy'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/gudipadu-village-sewing-machine-house.jpg"
                alt="Sewing machine livelihood setup in village home"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'గ్రామ నివాసంలో కుట్టుమిషన్ ఉపాధి' : 'Sewing Machine Unit at Home'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/donation-welfare-support.jpg"
                alt="Textile materials and women livelihood review"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'వస్త్రాల ఎంపిక & నాణ్యత పరిశీలన' : 'Textile Training & Quality Review'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Month Course Curriculum Outline */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-forest-100 shadow-md space-y-6 mb-16">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold text-gold-600 tracking-wider">
              {isTelugu ? 'శిక్షణా ప్రణాళిక' : 'Structured Curriculum'}
            </span>
            <h3 className={`text-2xl sm:text-3xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {isTelugu ? '3 నెలల సమగ్ర టైలరింగ్ కోర్సు వివరాలు' : 'Our 3-Month Certified Tailoring Program'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-6 rounded-2xl bg-cream-50 border border-forest-100 space-y-2">
              <span className="px-3 py-1 rounded-full bg-forest-800 text-gold-400 font-bold text-xs">
                {isTelugu ? 'నెల 1: ప్రాథమిక కుట్లు' : 'Month 1: Fundamentals'}
              </span>
              <h4 className="text-base font-bold text-forest-950 pt-2">
                {isTelugu ? 'మెషిన్ ఆపరేషన్ & కట్టింగ్' : 'Machine Operation & Straight Stitching'}
              </h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                {isTelugu
                  ? 'మిషన్ భాగాలు, దారం ఎక్కించడం, సూది అమరిక మరియు చేతి కుట్లు, ప్రాథమిక కటింగ్ పద్ధతులు.'
                  : 'Machine maintenance, threading, bobbin tension, measurement techniques, and edge finishing.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-cream-50 border border-forest-100 space-y-2">
              <span className="px-3 py-1 rounded-full bg-forest-800 text-gold-400 font-bold text-xs">
                {isTelugu ? 'నెల 2: దుస్తుల డిజైన్' : 'Month 2: Garment Crafting'}
              </span>
              <h4 className="text-base font-bold text-forest-950 pt-2">
                {isTelugu ? 'బ్లౌజులు & కుర్తాల కుట్లు' : 'Blouse Cutting & Salwar Suits'}
              </h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                {isTelugu
                  ? 'పర్ఫెక్ట్ కొలతలతో బ్లౌజులు, పిల్లల గౌనులు, లంగాలు మరియు కుర్తాల డిజైనింగ్ & కుట్లు.'
                  : 'Pattern making, lining attachment, neck piping, fitting adjustments for regional market demands.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-cream-50 border border-forest-100 space-y-2">
              <span className="px-3 py-1 rounded-full bg-forest-800 text-gold-400 font-bold text-xs">
                {isTelugu ? 'నెల 3: స్వయం ఉపాధి' : 'Month 3: Enterprise'}
              </span>
              <h4 className="text-base font-bold text-forest-950 pt-2">
                {isTelugu ? 'మార్కెటింగ్ & ఆర్డర్ల నిర్వహణ' : 'Pricing, Quality & Client Handling'}
              </h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                {isTelugu
                  ? 'స్కూల్ యూనిఫాం కాంట్రాక్టులు, కస్టమర్ల ఆర్డర్లు తీసుకోవడం, ధర నిర్ణయించడం మరియు లాభాల గణన.'
                  : 'Cost estimation, finishing quality checks, building a client base, and Self-Help Group microloans.'}
              </p>
            </div>
          </div>
        </div>

        {/* Sponsor a Machine CTA */}
        <div className="bg-gradient-to-r from-forest-900 to-forest-800 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <Sparkles className="w-12 h-12 text-gold-400 mx-auto" />
          <h3 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'ఒక గ్రామీణ మహిళకు కుట్టుమిషన్ బహుమతిగా ఇవ్వండి' : 'Gift a Sewing Machine to a Deserving Woman'}
          </h3>
          <p className="text-sm text-forest-200 max-w-2xl mx-auto">
            {isTelugu
              ? 'రూ. 5,000 సహాయంతో శిక్షణ పూర్తి చేసుకున్న నిరుపేద మహిళకు కుట్టుమిషన్ మరియు టైలరింగ్ టూల్‌కిట్ అందించి ఆమె జీవితంలో స్థిరమైన ఉపాధిని నింపవచ్చు.'
              : '₹5,000 sponsors a heavy-duty sewing machine kit for a graduate trainee, immediately establishing her independent home tailoring livelihood.'}
          </p>
          <div className="pt-2">
            <Link
              to="/donate"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-forest-950" />
              <span>{isTelugu ? 'కుట్టుమిషన్ స్పాన్సర్ చేయండి' : 'Sponsor A Sewing Machine'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
