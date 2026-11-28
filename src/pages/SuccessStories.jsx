  import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProgramSubNav from '../components/ProgramSubNav';
import {
  Heart,
  Quote,
  ShieldCheck
} from 'lucide-react';

export default function SuccessStories() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  const detailedStories = [
    {
      id: 'renuka',
      initial: 'R',
      image: '/assets/images/real/story-women-empowerment.jpg',
      name: t('stories.story1_name'),
      role: t('stories.story1_role'),
      quote: t('stories.story1_quote'),
      impactTag: isTelugu ? 'నెలకు ₹8,000 స్థిర ఆదాయం' : 'Monthly Steady Income of ₹8,000+',
      backgroundEn:
        'Living in a remote village in Andhra Pradesh with an ailing husband and two school-going children, Renuka struggled with erratic seasonal farm wages. She enrolled in Vennela Society\'s free 3-month tailoring academy.',
      backgroundTe:
        'భర్త అనారోగ్యం, ఇద్దరు బడి పిల్లలతో నిస్సహాయ స్థితిలో ఉన్న రేణుక గారు వెన్నెలా సొసైటీ వారి ఉచిత 3 నెలల టైలరింగ్ శిక్షణలో చేరారు. మెషిన్ కుట్లు నేర్చుకుని నేడు ఇంట్లోనే గౌనులు, బ్లౌజులు కుడుతూ స్థిరమైన ఉపాధిని పొందుతున్నారు.',
      outcomeEn:
        'With skills in blouse cutting and school uniform crafting, she established her home sewing service and now pays her children\'s school fees with pride and dignity.',
      outcomeTe:
        'తన పిల్లల స్కూల్ ఫీజులను తానే చెల్లించగలగడం ఆమెకు ఎనలేని ఆత్మవిశ్వాసాన్ని మరియు కుటుంబానికి శాశ్వత ఆర్థిక భద్రతను ఇచ్చింది.'
    },
    {
      id: 'sai-teja',
      initial: 'S',
      image: '/assets/images/real/program-child-education.jpg',
      name: t('stories.story2_name'),
      role: t('stories.story2_role'),
      quote: t('stories.story2_quote'),
      impactTag: isTelugu ? 'తరగతిలో 1వ ర్యాంక్ సాధన' : '1st Rank in School Exams',
      backgroundEn:
        'Sai Teja\'s parents work as agricultural daily wage laborers and could not afford private tuition or study reference books. Sai fell behind in 6th grade mathematics and English.',
      backgroundTe:
        'తల్లిదండ్రులు వ్యవసాయ కూలీలు కావడం వల్ల సాయి తేజకు ప్రైవేట్ ట్యూషన్లు చెప్పించే స్తోమత లేక 6వ తరగతిలో లెక్కలు, ఇంగ్లీష్ పరీక్షల్లో వెనుకబడిపోయాడు.',
      outcomeEn:
        'Joining Vennela Society\'s evening study circle provided him with free reference books, dedicated volunteer tutoring, and nutritious evening snacks. In his 7th-grade finals, he achieved top honors.',
      outcomeTe:
        'వెన్నెలా సొసైటీ సాయంత్రపు స్టడీ సెంటర్‌లో ఉచిత పుస్తకాలు, మార్గదర్శకత్వం మరియు పౌష్టికాహార స్నాక్స్ అందించడం ద్వారా 7వ తరగతి వార్షిక పరీక్షల్లో క్లాస్ ఫస్ట్ సాధించాడు.'
    },
    {
      id: 'ramaiah',
      initial: 'R',
      image: '/assets/images/real/story-elderly-pension.jpg',
      name: t('stories.story3_name'),
      role: t('stories.story3_role'),
      quote: t('stories.story3_quote'),
      impactTag: isTelugu ? '24/7 వైద్య & ఆశ్రమ రక్షణ' : '24/7 Loving Care & Dignity',
      backgroundEn:
        'At 76 years of age and after losing his lifelong spouse, Ramaiah Thatayya found himself alone in his village with no family support, struggling with chronic joint pain and malnutrition.',
      backgroundTe:
        '76 సంవత్సరాల వయస్సులో భార్య చనిపోయి, పట్టించుకునే వారు లేక ఒంటరిగా నడుము నొప్పులు, ఆకలితో అల్లాడుతున్న రామయ్య తాతయ్యను గ్రామస్తుల సహకారంతో మా ఆశ్రమంలో చేర్చుకున్నాము.',
      outcomeEn:
        'Vennela Society welcomed him into the Old Age Home shelter. Today, he receives daily warm meals, regular blood pressure monitoring, and lives among peers who treat him like family.',
      outcomeTe:
        'నేడు ఆయనకు పరిశుభ్రమైన పడక, రోజూ 3 పూటలా వేడి భోజనం, ఉచిత మందులు మరియు తోటి స్నేహితులతో ఆనందకరమైన వాతావరణం లభిస్తోంది.'
    }
  ];

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/assets/images/real/subpage-hero-court-arch.jpg"
            alt="Success stories of rural transformation"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {t('stories.tag')}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('stories.title')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {t('stories.subtitle')}
          </p>
        </div>
      </section>

      {/* Sticky Program Navigation Bar */}
      <ProgramSubNav />

      {/* Consent Notice */}
      <section className="py-6 bg-forest-50 border-b border-forest-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2 text-xs text-forest-800 font-medium text-center">
          <ShieldCheck className="w-4 h-4 text-gold-600 shrink-0" />
          <span>{t('stories.consent_note')}</span>
        </div>
      </section>

      {/* Detailed Story Cards */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {detailedStories.map((story) => (
          <div
            key={story.id}
            className="p-8 sm:p-12 rounded-3xl bg-white border border-forest-100 shadow-lg space-y-8"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-forest-100">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-gold-400 shadow-md shrink-0 bg-forest-800 flex items-center justify-center">
                  {story.image ? (
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-gold-400 font-display font-extrabold text-2xl">
                      {story.initial}
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-forest-950 font-display">
                    {story.name}
                  </h2>
                  <p className="text-xs font-bold text-gold-600 uppercase tracking-wide">
                    {story.role}
                  </p>
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-forest-100 text-forest-800 text-xs font-bold border border-forest-200">
                ★ {story.impactTag}
              </span>
            </div>

            {/* Quote Block */}
            <div className="relative p-6 sm:p-8 rounded-2xl bg-cream-50 border-l-4 border-gold-500 shadow-sm">
              <Quote className="w-8 h-8 text-gold-400 mb-2 opacity-50" />
              <p className={`text-base sm:text-lg italic text-forest-900 leading-relaxed ${isTelugu ? 'font-telugu' : 'font-body'}`}>
                {story.quote}
              </p>
            </div>

            {/* Narrative: The Challenge & The Transformation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed text-charcoal-700">
              <div className="p-5 rounded-2xl bg-forest-50/50 border border-forest-100">
                <h3 className="font-bold text-forest-900 text-xs uppercase tracking-wider mb-2">
                  {isTelugu ? 'ప్రారంభ పరిస్థితి' : 'The Challenge Faced'}
                </h3>
                <p>{isTelugu ? story.backgroundTe : story.backgroundEn}</p>
              </div>

              <div className="p-5 rounded-2xl bg-forest-50/50 border border-forest-100">
                <h3 className="font-bold text-forest-900 text-xs uppercase tracking-wider mb-2">
                  {isTelugu ? 'సాధించిన మార్పు' : 'The Transformation'}
                </h3>
                <p>{isTelugu ? story.outcomeTe : story.outcomeEn}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Support CTA */}
        <div className="bg-forest-900 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <Heart className="w-12 h-12 text-gold-400 mx-auto fill-gold-400" />
          <h3 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'మరిన్ని విజయ గాథలు లిఖించేందుకు తోడ్పడండి' : 'Help Us Write More Stories of Hope'}
          </h3>
          <p className="text-sm text-forest-200 max-w-2xl mx-auto">
            {t('donate_cta.desc')}
          </p>
          <div className="pt-2">
            <Link
              to="/donate"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-forest-950" />
              <span>{t('header.donate')}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
