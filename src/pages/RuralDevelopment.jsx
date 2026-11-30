import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProgramSubNav from '../components/ProgramSubNav';
import {
  Trees,
  Droplets,
  Sun,
  CheckCircle2,
  Users,
  MapPin,
  Camera,
  ArrowRight
} from 'lucide-react';

export default function RuralDevelopment() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner with Authentic Fieldwork Photo */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/assets/images/real/gudipadu-village-turquoise-house.jpg"
            alt="Rural development and village survey in Gudipadu village"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'గ్రామీణ వికాసం & మౌలిక వసతులు' : 'Community Infrastructure'}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('programs.rural_development')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {isTelugu
              ? 'గ్రామ పంచాయతీల సహకారంతో స్వచ్ఛమైన తాగునీరు, పారిశుధ్యం, డ్రైనేజీ వ్యవస్థ మెరుగుదల మరియు గ్రామీణ ఆవాసాల సమగ్ర అభివృద్ధి.'
              : 'Empowering rural hamlets through potable drinking water installations, village sanitation campaigns, and transparent household infrastructure audits.'}
          </p>
        </div>
      </section>

      {/* Sticky Program Navigation Bar */}
      <ProgramSubNav />

      {/* Main Content */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
              <img
                src="/assets/images/real/program-rural-development.jpg"
                alt="Clean drinking water project and village development survey in Andhra Pradesh"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-950/85 text-gold-300 text-xs font-semibold backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>{isTelugu ? 'గ్రామీణ సర్వే & జీవనోపాధి, గుడిపాడు' : 'Village Survey, Gudipadu'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              <Trees className="w-4 h-4 text-forest-700" />
              <span>{isTelugu ? 'పల్లెల పురోగతి' : 'Sustainable Villages'}</span>
            </div>
            <h2 className={`text-2xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {isTelugu ? 'బలమైన, స్వయం సమృద్ధ గ్రామీణ సమాజాల నిర్మాణం' : 'Building Resilient, Self-Reliant Village Communities'}
            </h2>
            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
              {isTelugu
                ? 'వ్యక్తిగత సహాయంతో పాటు మొత్తం గ్రామీణ ఆవాసాలలో జీవన ప్రమాణాలు మెరుగుపడాలనే లక్ష్యంతో మేము పనిచేస్తున్నాము. గ్రామ పంచాయతీలు, యువజన సంఘాల సమన్వయంతో మౌలిక వసతులు, స్వచ్ఛ తాగునీరు, పారిశుధ్య కార్యక్రమాలను చేపడుతున్నాము.'
                : 'Sustainable transformation requires strengthening the community ecosystem. Vennela Rural & Urban Development Society, Adoni works hand-in-hand with village Gram Panchayats, youth clubs, and farmer groups to improve clean water access, hygiene, and environmental well-being.'}
            </p>

            <div className="space-y-3 pt-2">
              {[
                isTelugu ? 'గ్రామీణ పాఠశాలలు & అంగన్‌వాడీల్లో స్వచ్ఛ తాగునీటి శుద్ధీకరణ ప్లాంట్ల ఏర్పాటు' : 'Safe drinking water installations & community filtration systems in rural schools and hamlets',
                isTelugu ? 'గ్రామ పారిశుధ్యం, మురుగు కాలువల శుభ్రత మరియు కాలుష్య రహిత పరిసరాల అవగాహన' : 'Village hygiene campaigns, drainage clearing drives, and plastic-free village pledges',
                isTelugu ? 'ఇంటింటి సంక్షేమ సర్వే: నిరుపేద కుటుంబాల సమస్యలను గుర్తించి ప్రభుత్వ శాఖలకు నివేదించడం' : 'Comprehensive GPS household audits documenting unserved infrastructure and welfare entitlement gaps',
                isTelugu ? 'గ్రామీణ యువతకు సామాజిక సేవా స్ఫూర్తి మరియు ఉపాధి నైపుణ్యాల మార్గదర్శకత్వం' : 'Organizing youth volunteer corps for emergency disaster response and local community guardianship'
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white shadow-sm border border-forest-100">
                  <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-charcoal-800">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Authentic Fieldwork Photo Gallery for Rural Development */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Camera className="w-5 h-5 text-gold-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-forest-950 font-display">
              {isTelugu ? 'గ్రామీణ వికాస క్షేత్ర పరిశీలన — వాస్తవ చిత్రాలు' : 'Fieldwork in Action — Rural Upliftment Gallery'}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/vennela-village-household-survey.jpg"
                alt="Door-to-door household infrastructure audit across village streets"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'ఇంటింటి మౌలిక వసతుల క్షేత్ర సర్వే' : 'Doorstep Household Infrastructure Audit'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/rural-water-pathway.jpg"
                alt="Village approach road and water pathway infrastructure audit"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'తాగునీటి సౌకర్యం & రోడ్ల మౌలిక వసతుల పరిశీలన' : 'Drinking Water Access & Pathway Audit'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/gudipadu-village-blue-house.jpg"
                alt="Village living conditions survey outside home"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'పల్లె గృహాల వాస్తవ జీవన స్థితి సర్వే' : 'Village Living Conditions Assessment'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars of Village Action */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-3 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
              <Droplets className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-forest-950 font-display">
              {isTelugu ? 'స్వచ్ఛమైన తాగునీరు' : 'Clean Water Access'}
            </h3>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              {isTelugu
                ? 'మారుమూల గ్రామీణ ఆవాసాలలో నీటి శుద్ధీకరణ ఫిల్టర్ల ఏర్పాటు మరియు నీటి పొదుపుపై రైతులకు అవగాహన.'
                : 'Community filtration systems and rainwater harvesting awareness for sustainable water conservation.'}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-3 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
              <Sun className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-forest-950 font-display">
              {isTelugu ? 'పర్యావరణ స్పృహ & హరితహారం' : 'Green Village Drives'}
            </h3>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              {isTelugu
                ? 'గ్రామ వీధుల్లో చెట్ల పెంపకం, పాఠశాలల్లో న్యూట్రిషన్ గార్డెన్లు మరియు ప్లాస్టిక్ రహిత పల్లెల ఉద్యమం.'
                : 'Tree plantation around public spaces, kitchen nutrition gardens, and single-use plastic reduction drives.'}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-3 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-800 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-forest-950 font-display">
              {isTelugu ? 'యువజన సంఘాల తోడ్పాటు' : 'Youth Leadership'}
            </h3>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              {isTelugu
                ? 'గ్రామీణ యువతకు సామాజిక సేవా స్ఫూర్తి మరియు ఉపాధి అవకాశాలపై నిపుణుల సలహాలు అందించడం.'
                : 'Organizing village youth volunteer circles for emergency relief and career counseling workshops.'}
            </p>
          </div>
        </div>

        {/* Community Outreach & Volunteer Action */}
        <div className="bg-gradient-to-r from-forest-900 to-forest-800 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <Trees className="w-12 h-12 text-gold-400 mx-auto" />
          <h3 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'గ్రామీణ వికాసంలో చేయి కలపండి' : 'Join Hands in Village Development'}
          </h3>
          <p className="text-sm text-forest-200 max-w-2xl mx-auto leading-relaxed">
            {isTelugu
              ? 'గ్రామాల్లో తాగునీరు, పారిశుధ్యం, మరియు సామాజిక అవగాహన కార్యక్రమాలలో మాతో కలిసి పనిచేయడానికి సంప్రదించండి.'
              : 'Collaborate with Vennela Society on rural drinking water, sanitation awareness, and grassroots community upliftment projects.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{isTelugu ? 'మమ్మల్ని సంప్రదించండి' : 'Contact Our Team'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
