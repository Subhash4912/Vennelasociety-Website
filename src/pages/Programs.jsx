import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProgramSubNav from '../components/ProgramSubNav';
import {
  BookOpen,
  Utensils,
  Home as HomeIcon,
  Sparkles,
  Trees,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import ScrollRevealText from '../components/ScrollRevealText';

export default function Programs() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  const programList = [
    {
      id: 'child-education',
      to: '/programs/child-education',
      title: t('programs.child_education'),
      desc: t('programs.child_education_desc'),
      img: '/assets/images/real/program-child-education.jpg',
      icon: BookOpen,
      tag: isTelugu ? 'విద్యా వికాసం' : 'Education Pillar',
      stats: isTelugu ? 'సాయంత్రపు ట్యూషన్లు & స్టడీ కిట్లు' : 'Evening Tutoring & Full Study Kits'
    },
    {
      id: 'food-support',
      to: '/programs/food-support',
      title: t('programs.food_support'),
      desc: t('programs.food_support_desc'),
      img: '/assets/images/real/program-food-ration-support.jpg',
      icon: Utensils,
      tag: isTelugu ? 'ఆకలి నివారణ' : 'Hunger Relief',
      stats: isTelugu ? 'తాజా భోజనం & నిత్యావసర కిట్లు' : 'Daily Fresh Meals & Monthly Ration Kits'
    },
    {
      id: 'elderly-care',
      to: '/programs/elderly-care',
      title: t('programs.elderly_care'),
      desc: t('programs.elderly_care_desc'),
      img: '/assets/images/real/program-elderly-care.jpg',
      icon: HomeIcon,
      tag: isTelugu ? 'ఆప్యాయతతో కూడిన ఆశ్రయం' : 'Elder Sanctuary',
      stats: isTelugu ? '24/7 వైద్య పర్యవేక్షణ & నివాసం' : '24/7 Shelter, Care & Free Medicines'
    },
    {
      id: 'women-empowerment',
      to: '/programs/women-empowerment',
      title: t('programs.women_empowerment'),
      desc: t('programs.women_empowerment_desc'),
      img: '/assets/images/real/women-tailoring-training-center.jpg',
      icon: Sparkles,
      tag: isTelugu ? 'స్వయం ఉపాధి' : 'Livelihoods',
      stats: isTelugu ? 'ఉచిత కుట్టుమిషన్ & వృత్తి శిక్షణ' : 'Free Sewing Machine & Design Classes'
    },
    {
      id: 'rural-development',
      to: '/programs/rural-development',
      title: t('programs.rural_development'),
      desc: t('programs.rural_development_desc'),
      img: '/assets/images/real/rural-village-infrastructure.jpg',
      icon: Trees,
      tag: isTelugu ? 'గ్రామ వికాసం' : 'Community Upliftment',
      stats: isTelugu ? 'స్వచ్ఛ తాగునీరు & పారిశుధ్యం' : 'Clean Drinking Water & Sanitation'
    },
    {
      id: 'legal-awareness',
      to: '/gallery',
      title: isTelugu ? 'న్యాయ చైతన్య సదస్సులు & డీఎల్‌ఎస్‌ఏ ర్యాలీ' : 'Legal Rights & DLSA Court Rally',
      desc: isTelugu
        ? 'కర్నూలు జిల్లా కోర్టు మరియు జిల్లా న్యాయ సేవా అధికార సంస్థతో కలిసి గ్రామీణ ప్రజలకు ఉచిత న్యాయ అవగాహన మరియు సంక్షేమ హక్కుల చైతన్యం.'
        : 'Joint awareness marches and welfare entitlements clinics with Kurnool District Court & District Legal Services Authority (DLSA).',
      img: '/assets/images/real/hero-kurnool-court-rally.jpg',
      icon: ShieldCheck,
      tag: isTelugu ? 'న్యాయ చైతన్యం' : 'Legal Literacy',
      stats: isTelugu ? 'కర్నూలు జిల్లా కోర్టు & డీఎల్‌ఎస్‌ఏ భాగస్వామ్యం' : 'Joint March with Kurnool District Court & DLSA'
    }
  ];

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/images/real/gudipadu-village-four-women-leaders.jpg"
            alt="Vennela Educational and Rural Development Society field services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {t('programs.tag')}
          </span>
          <ScrollRevealText
            as="h1"
            mode="char"
            className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}
          >
            {t('programs.heading')}
          </ScrollRevealText>
          <ScrollRevealText
            as="p"
            mode="word"
            delay={0.15}
            className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed"
          >
            {t('programs.subtitle')}
          </ScrollRevealText>
        </div>
      </section>

      {/* Sticky Program Navigation Bar */}
      <ProgramSubNav />

      {/* Programs Cards Grid */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programList.map((prog) => {
            const Icon = prog.icon;
            return (
              <div
                key={prog.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-forest-100 flex flex-col justify-between card-hover"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={prog.img}
                      alt={prog.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-forest-950/85 text-gold-300 text-xs font-bold backdrop-blur-sm">
                      {prog.tag}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-forest-100 text-forest-800 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className={`text-xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                        {prog.title}
                      </h2>
                    </div>

                    <p className="text-sm text-charcoal-700 leading-relaxed">
                      {prog.desc}
                    </p>

                    <div className="p-3 rounded-xl bg-forest-50 text-xs text-forest-800 font-medium">
                      ✓ {prog.stats}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-0">
                  <Link
                    to={prog.to}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>{prog.id === 'legal-awareness' ? (isTelugu ? 'ర్యాలీ గ్యాలరీని వీక్షించండి' : 'View Rally Photos') : t('programs.read_more')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Community Connect CTA */}
      <section className="bg-forest-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Sparkles className="w-12 h-12 text-gold-400 mx-auto" />
          <h2 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'మా సేవా కార్యక్రమాల్లో మీరు భాగస్వాములు అవ్వండి' : 'Partner With Us in Transforming Rural Lives'}
          </h2>
          <p className="text-base text-forest-200 max-w-2xl mx-auto leading-relaxed">
            {isTelugu
              ? 'ఆంధ్రప్రదేశ్‌లోని గ్రామాల్లో నిరుపేదల అభ్యున్నతి మరియు సేవా కార్యక్రమాలలో భాగస్వాములు కావడానికి మమ్మల్ని సంప్రదించండి.'
              : 'Reach out to collaborate, volunteer, or support our community initiatives across Andhra Pradesh.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-2"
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
