import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProgramSubNav from '../components/ProgramSubNav';
import {
  Utensils,
  CheckCircle2,
  MapPin,
  Camera,
  ArrowRight
} from 'lucide-react';

export default function FoodSupport() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner with Authentic Fieldwork Photo */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/assets/images/real/gudipadu-village-neem-tree-ration.jpg"
            alt="Essential ration distribution under village neem tree in Gudipadu"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'ఆహార సంరక్షణ పథకం' : 'Hunger Relief Program'}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('programs.food_support')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {isTelugu
              ? 'ఆకలి లేని సమాజం కోసం గ్రామీణ పేదలకు, వృద్ధులకు మరియు అభాగ్యులకు నిరంతర అన్నదానం మరియు నెలవారీ నిత్యావసర సరుకుల కిట్ల పంపిణీ.'
              : 'Nourishing destitute families, bedridden seniors, and hungry souls with daily warm meals and monthly staple grocery kits across rural Andhra Pradesh.'}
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
                src="/assets/images/real/program-food-ration-support.jpg"
                alt="Volunteers distributing essential food and ration packages to poor families"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-950/85 text-gold-300 text-xs font-semibold backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>{isTelugu ? 'నిత్యావసరాల పంపిణీ, గుడిపాడు గ్రామం' : 'Ration Distribution, Gudipadu Village'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              <Utensils className="w-4 h-4 text-forest-700" />
              <span>{isTelugu ? 'ఆకలి నివారణ' : 'Daily Annadanam'}</span>
            </div>
            <h2 className={`text-2xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {isTelugu ? 'ఆకలి లేని సమాజం కోసం మా నిరంతర అన్నదానం' : 'Nourishing Destitute Families & Abandoned Elders'}
            </h2>
            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
              {isTelugu
                ? 'గ్రామీణ ప్రాంతాల్లో వృద్ధులు, వికలాంగులు మరియు పని దొరకని రోజువారీ కూలీల కుటుంబాలు పోషకాహార లోపంతో బాధపడుతున్నారు. వెన్నెలా డెవలప్‌మెంట్ సొసైటీ ద్వారా మేము ప్రతిరోజూ స్వచ్ఛమైన, వేడి భోజనాన్ని అందించడంతో పాటు, నెలకు సరిపడా బియ్యం, పప్పుల నిత్యావసర సరుకుల కిట్లను పంపిణీ చేస్తున్నాము.'
                : 'In rural hamlets, frail elders and daily wage families frequently face food insecurity. Vennela Rural & Urban Development Society, Adoni bridges this critical gap through hygienic community kitchens, daily hot meal drives, and monthly staple grocery kits delivered right to their doorsteps.'}
            </p>

            <div className="space-y-3 pt-2">
              {[
                isTelugu ? 'ప్రతిరోజూ వేడి, పరిశుభ్రమైన తాజా భోజనం నిస్సహాయ వృద్ధులకు ఉచితంగా అందించబడుతుంది' : 'Daily hot, nutritious, freshly cooked meals served to destitute seniors with utmost respect',
                isTelugu ? 'నెలవారీ సరుకుల కిట్: 25 కిలోల బియ్యం, కందిపప్పు, వంటనూనె, ఉప్పు, కారం మరియు మసాలాలు' : 'Monthly dry ration bags: 25kg quality rice, toor dal, edible oil, iodized salt, and essential spices',
                isTelugu ? 'తీవ్రమైన ఎండలు మరియు వర్షాకాలంలో మారుమూల గిరిజన/గ్రామీణ ప్రాంతాలకు అత్యవసర ఆహార సహాయం' : 'Emergency food relief during seasonal droughts, heavy rains, and agricultural off-seasons',
                isTelugu ? 'స్వచ్ఛమైన మరియు పరిశుభ్రమైన నాణ్యతా ప్రమాణాలు, పోషకాలతో కూడిన సమతుల్య ఆహారం' : 'Strict food safety standards, balanced nutrition, and hygienic community preparation'
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white shadow-sm border border-forest-100">
                  <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-charcoal-800">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Authentic Fieldwork Photo Gallery for Food Support */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Camera className="w-5 h-5 text-gold-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-forest-950 font-display">
              {isTelugu ? 'క్షేత్రస్థాయి అన్నదాన దృశ్యాలు — అసలైన చిత్రాలు' : 'Fieldwork in Action — Food Relief Gallery'}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/gudipadu-village-neem-tree-ration.jpg"
                alt="Ration kit delivery under neem tree"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'వేపచెట్టు నీడన నిత్యావసరాల పంపిణీ' : 'Village Neem Tree Ration Distribution'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/food-monthly-grocery-kit.jpg"
                alt="Monthly staple grocery kits distribution"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'నెలవారీ నిత్యావసర సరుకుల కిట్ల వితరణ' : 'Monthly Staple Grocery Kits Distribution'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/food-direct-handover-elders.jpg"
                alt="Direct food package handover to rural elders"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'నిరుపేద వృద్ధులకు ప్రత్యక్ష ఆహార పొట్లాలు' : 'Direct Food Package Handover to Rural Elders'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Food Support Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-2 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-bold text-forest-950">
              {isTelugu ? 'నిత్యాన్నదానం' : 'Daily Warm Meals'}
            </h3>
            <p className="text-xs text-charcoal-600 leading-relaxed pt-1">
              {isTelugu ? 'వృద్ధాశ్రమ నివాసితులకు రోజూ వేడి, పోషకమైన భోజనం నిరంతరాయంగా అందించబడుతుంది.' : 'Providing nutritious warm breakfast, lunch and dinner every day to shelter residents.'}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-2 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-bold text-forest-950">
              {isTelugu ? 'నిరుపేదలకు సరుకుల కిట్స్' : 'Essential Grocery Kits'}
            </h3>
            <p className="text-xs text-charcoal-600 leading-relaxed pt-1">
              {isTelugu ? 'వితంతువులు, దివ్యాంగులు మరియు నిరుపేద కుటుంబాలకు బియ్యం, పప్పులు, నూనె సరుకుల పంపిణీ.' : 'Monthly distribution of staple grains and groceries to vulnerable rural households.'}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-forest-100 shadow-sm space-y-2 text-center hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-bold text-forest-950">
              {isTelugu ? 'క్షేత్రస్థాయి ఆహార వితరణ' : 'Community Meal Drives'}
            </h3>
            <p className="text-xs text-charcoal-600 leading-relaxed pt-1">
              {isTelugu ? 'పండుగలు మరియు ప్రత్యేక సందర్భాలలో గ్రామీణ ఆవాసాలలో సామూహిక అన్నదాన కార్యక్రమాలు.' : 'Organizing collective food relief drives across underserved hamlets in Andhra Pradesh.'}
            </p>
          </div>
        </div>

        {/* Community Food Mission CTA */}
        <div className="bg-gradient-to-r from-forest-900 to-forest-800 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <Utensils className="w-12 h-12 text-gold-400 mx-auto" />
          <h3 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'ఆకలి నిర్మూలన ప్రయాణంలో మాతో భాగస్వాములు అవ్వండి' : 'Join Us in Fighting Rural Hunger'}
          </h3>
          <p className="text-sm text-forest-200 max-w-2xl mx-auto leading-relaxed">
            {isTelugu
              ? 'మా అన్నదాన కార్యక్రమాలలో వాలంటీర్‌గా పాల్గొనడానికి లేదా గ్రామాల్లో ఆహార సహాయం అవసరమైన వారిని తెలియజేయడానికి మమ్మల్ని సంప్రదించండి.'
              : 'Reach out to volunteer with our daily food distribution drives or connect us with communities needing nutritional support.'}
          </p>
          <div className="pt-2">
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
