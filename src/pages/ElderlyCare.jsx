import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProgramSubNav from '../components/ProgramSubNav';
import {
  CheckCircle2,
  Phone,
  ArrowRight,
  MapPin,
  Camera,
  Home as HomeIcon
} from 'lucide-react';

export default function ElderlyCare() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner with Authentic Fieldwork Photo */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/assets/images/real/gudipadu-village-elderly-charpoy.jpg"
            alt="Elderly care dialogue on charpoy in Gudipadu village"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'వృద్ధుల ఆశ్రమం & సంరక్షణ' : 'Old Age Home Sanctuary'}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('programs.elderly_care')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {isTelugu
              ? 'ఆదరణ కరువైన నిస్సహాయ గ్రామీణ వృద్ధులకు సురక్షితమైన నీడ, ఉచిత పౌష్టికాహారం, వైద్యం మరియు ఆత్మీయ కుటుంబ వాతావరణం.'
              : 'Providing unconditional sanctuary, dignified shelter, routine medical monitoring, and affectionate companionship for destitute and abandoned rural elders.'}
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
                src="/assets/images/real/program-elderly-care.jpg"
                alt="Loving elderly care and pension support at Vennela Rural & Urban Development Society, Adoni in Andhra Pradesh"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-950/85 text-gold-300 text-xs font-semibold backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>{isTelugu ? 'వృద్ధుల పింఛన్ & సంరక్షణ, గుడిపాడు' : 'Elder Care Dialogue, Gudipadu'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              <HomeIcon className="w-4 h-4 text-forest-700" />
              <span>{isTelugu ? 'ఆప్యాయతతో కూడిన ఆశ్రయం' : 'Loving Old Age Sanctuary'}</span>
            </div>
            <h2 className={`text-2xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {isTelugu ? 'జీవిత చరమాంకంలో ఆప్యాయత, ఆదరణ మరియు ఆరోగ్య భద్రత' : 'Restoring Peace, Honor & Dignity in Senior Years'}
            </h2>
            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
              {isTelugu
                ? 'కుటుంబ సభ్యుల నిరాదరణకు గురై లేదా ఆధారము లేక నిస్సహాయ స్థితిలో ఉన్న గ్రామీణ వృద్ధులను చేరదీసి, వారికి సురక్షితమైన నీడను కల్పించడమే మా వృద్ధాశ్రమం యొక్క ప్రధాన లక్ష్యం. ఇక్కడ వారు ఒంటరివారు కాదు; ఒకే ఆత్మీయ కుటుంబం.'
                : 'Aging without financial support or family care is a painful reality for many rural elders. Vennela Rural & Urban Development Society, Adoni’s Old Age Home provides an unconditional haven where every senior citizen receives loving care, nutritious dietary meals, routine doctor checkups, and genuine emotional companionship.'}
            </p>

            <div className="space-y-3 pt-2">
              {[
                isTelugu ? '24/7 పరిశుభ్రమైన వసతి: సౌకర్యవంతమైన పడకలు, ప్రశాంతమైన వాతావరణం మరియు భద్రత' : '24/7 Clean Shelter: Hygienic beds, clean living quarters, and peaceful compassionate surroundings',
                isTelugu ? 'నిరంతర వైద్య పర్యవేక్షణ: రక్తపోటు, మధుమేహం తనిఖీలు మరియు ఉచిత అవసరమైన మందులు' : 'Routine Geriatric Healthcare: BP and blood sugar monitoring with 100% free essential medicines',
                isTelugu ? 'ప్రభుత్వ పింఛన్ల అనుసంధానం: అర్హులైన వృద్ధులకు ఆధార్ బయోమెట్రిక్స్ & పింఛన్ నమోదు సహాయం' : 'Government Pension Facilitation: Aadhaar biometric verification and direct welfare scheme enrollment',
                isTelugu ? 'ఆత్మీయ సంభాషణ & గౌరవప్రదమైన వీడ్కోలు: ఒంటరితనం దూరం చేసే సాంస్కృతిక కార్యక్రమాలు' : 'Emotional Dignity: Cultural celebrations, loving conversations, and respectful final rites'
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white shadow-sm border border-forest-100">
                  <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-charcoal-800">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Authentic Fieldwork Photo Gallery for Elderly Care */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Camera className="w-5 h-5 text-gold-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-forest-950 font-display">
              {isTelugu ? 'వృద్ధుల సంరక్షణ క్షేత్ర చిత్రాలు — వాస్తవ దృశ్యాలు' : 'Fieldwork in Action — Elderly Care Gallery'}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/elderly-porch-survey.jpg"
                alt="Doorstep senior health listening session on porch steps"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'ఇంటి మెట్ల వద్ద వృద్ధురాలి ఆరోగ్య విచారణ' : 'Porch Steps Elder Listening Session'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/elderly-farmer-verification.jpg"
                alt="Senior rural farmer welfare passbook verification"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'వృద్ధ రైతు సంక్షేమ పత్రాల పరిశీలన' : 'Senior Farmer Welfare Verification'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/story-elderly-pension.jpg"
                alt="Direct pension facilitation on porch"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'అరుగుపై పింఛన్ దరఖాస్తు ధృవీకరణ' : 'Direct Pension Document Assistance'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Visiting Guidelines & Sponsor Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-forest-950 font-display">
              {isTelugu ? 'వృద్ధాశ్రమాన్ని సందర్శించండి' : 'Visiting the Old Age Home'}
            </h3>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              {isTelugu
                ? 'మా ఆశ్రమంలోని తాతయ్యలు, అమ్మమ్మలతో సమయం గడపడానికి, పండుగలు జరుపుకోవడానికి మీరు ఎప్పుడైనా రావచ్చు. నివాసితుల దినచర్య మరియు విశ్రాంతి దృష్ట్యా ముందుగా హెల్ప్‌లైన్ ద్వారా తెలియజేయవలసిందిగా కోరడమైనది.'
                : 'Supporters and visitors are warmly encouraged to spend time, celebrate birthdays, and share conversation with our elders. To ensure their rest and medical schedule is respected, kindly inform our team prior to your visit.'}
            </p>
            <div className="pt-2">
              <a
                href="tel:+919703644225"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest-800 hover:text-gold-600 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-500" />
                <span>{isTelugu ? 'సందర్శన కొరకు సంప్రదించండి: +91 97036 44225' : 'Call for Visit Coordination: +91 97036 44225'}</span>
              </a>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-forest-950 font-display">
              {isTelugu ? 'వృద్ధుల సంరక్షణలో మీ సహకారం' : 'Elderly Care & Community Support'}
            </h3>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              {isTelugu
                ? 'వృద్ధుల ఆశ్రమాన్ని సందర్శించడానికి, వారితో సమయం గడపడానికి లేదా వృద్ధుల సంక్షేమ కార్యక్రమాలలో భాగస్వాములు కావడానికి మమ్మల్ని సంప్రదించండి.'
                : 'Connect with our team to visit our senior care facility, spend time with the elderly residents, or support elderly welfare activities.'}
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest-800 hover:text-gold-600 transition-colors cursor-pointer"
              >
                <span>{isTelugu ? 'మమ్మల్ని సంప్రదించండి' : 'Connect With Us'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Community Visit / Volunteer CTA */}
        <div className="bg-gradient-to-r from-forest-900 to-forest-800 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <HomeIcon className="w-12 h-12 text-gold-400 mx-auto" />
          <h3 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'వారి కళ్లలో ఆనందాన్ని నింపేందుకు మాతో చేరండి' : 'Bring Warmth and Care to Our Elders'}
          </h3>
          <p className="text-sm text-forest-200 max-w-2xl mx-auto leading-relaxed">
            {isTelugu
              ? 'మా వృద్ధాశ్రమానికి వచ్చి పెద్దల ఆశీర్వాదం తీసుకోవడానికి మరియు మీ సమయాన్ని వెచ్చించి వారికి సాంత్వన చేకూర్చడానికి సంప్రదించండి.'
              : 'Visit our senior home in Andhra Pradesh, meet our elders, and join hands in ensuring their dignity, love, and healthcare.'}
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{isTelugu ? 'సందర్శించండి / సంప్రదించండి' : 'Visit / Contact Us'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
