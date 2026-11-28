import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ProgramSubNav from '../components/ProgramSubNav';
import {
  Heart,
  CheckCircle2,
  ShieldAlert,
  GraduationCap,
  MapPin,
  Camera
} from 'lucide-react';

export default function ChildEducation() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner with Authentic Fieldwork Photo */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/assets/images/real/child-education-hero.jpg"
            alt="Rural Indian children learning with books and school bags"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'విద్యా సంక్షేమ పథకం' : 'Child Learning Support'}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('programs.child_education')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {isTelugu
              ? 'గ్రామీణ ప్రాంతాల్లోని నిరుపేద విద్యార్థులు ఆర్థిక ఇబ్బందుల వల్ల చదువు ఆపకుండా ఉచిత పుస్తకాలు, బ్యాగులు, ట్యూషన్ మరియు మార్గదర్శకత్వం అందిస్తున్నాము.'
              : 'Empowering underprivileged rural children with school kits, evening community tutoring, and mentorship so no child has to abandon their education.'}
          </p>
        </div>
      </section>

      {/* Sticky Program Navigation Bar */}
      <ProgramSubNav />

      {/* Main Content & Features */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
              <img
                src="/assets/images/real/program-child-education.jpg"
                alt="Rural school children education, mentorship and learning support"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-950/85 text-gold-300 text-xs font-semibold backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>{isTelugu ? 'గ్రామీణ విద్యా వికాస కేంద్రం, ఆంధ్రప్రదేశ్' : 'Rural Child Education & Mentoring'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-forest-700" />
              <span>{isTelugu ? 'విద్యా వెలుగులు' : 'Education is Transformation'}</span>
            </div>
            <h2 className={`text-2xl sm:text-4xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {isTelugu ? 'పల్లెటూరి పిల్లల బంగారు భవిష్యత్తుకు భరోసా' : 'Bridging the Rural Educational Divide'}
            </h2>
            <p className="text-base sm:text-lg text-charcoal-700 leading-relaxed">
              {isTelugu
                ? 'ఆర్థిక స్తోమత లేక రోజువారీ కూలీలకు వెళ్లే తల్లిదండ్రుల పిల్లలు ప్రాథమిక దశలోనే బడి మానేసే ప్రమాదం ఉంది. వెన్నెలా డెవలప్‌మెంట్ సొసైటీ ద్వారా మేము ప్రతి గ్రామంలో ప్రత్యేక అధ్యయన కేంద్రాలను నిర్వహిస్తూ, బాలబాలికలందరికీ సంపూర్ణ విద్యా సామగ్రిని అందజేస్తున్నాము.'
                : 'In rural hamlets across Andhra Pradesh, children of daily-wage agricultural laborers face enormous challenges staying in school. Vennela Rural & Urban Development Society, Adoni steps in with holistic learning support, textbooks, school bags, and after-school evening study coaching.'}
            </p>

            <div className="space-y-3 pt-2">
              {[
                isTelugu ? 'సమగ్ర విద్యా కిట్లు: స్కూల్ బ్యాగులు, నోట్‌బుక్స్, స్టేషనరీ & జామెట్రీ బాక్సులు' : 'Comprehensive School Kits: Sturdy bags, notebooks, geometry boxes, and stationery',
                isTelugu ? 'సాయంత్రపు ఉచిత ట్యూషన్లు: గణితం, సైన్స్, ఇంగ్లీష్ మరియు తెలుగు బోధన' : 'Evening Community Tutoring: Dedicated coaching in math, science, English & Telugu',
                isTelugu ? 'బాలికా విద్యా ప్రోత్సాహం: గ్రామీణ బాలికల డ్రాపౌట్స్ నివారణకు ప్రత్యేక చర్యలు' : 'Girl Child Retention: Monitoring attendance to ensure zero adolescent dropouts',
                isTelugu ? 'వ్యక్తిత్వ వికాసం & నైతిక విలువలు: పరిశుభ్రత, ఆరోగ్యం మరియు పౌర బాధ్యతలపై అవగాహన' : 'Health, Hygiene & Moral Values: Imparting clean habits, discipline, and digital literacy'
              ].map((text, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white shadow-sm border border-forest-100">
                  <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-charcoal-800">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Authentic Fieldwork Photo Gallery for Child Education */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Camera className="w-5 h-5 text-gold-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-forest-950 font-display">
              {isTelugu ? 'క్షేత్రస్థాయి విద్యా సేవలు — అసలైన విద్యార్థుల చిత్రాలు' : 'Fieldwork in Action — Student Education Gallery'}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/gudipadu-village-stone-bench-study.jpg"
                alt="Children learning on village stone bench in Gudipadu"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'రాతి బల్లపై బహిరంగ తరగతులు' : 'Stone Bench Open Study Circle'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/child-education-student-mentoring.jpg"
                alt="Smt. Vennela and volunteers mentoring school students"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'విద్యార్థులకు వ్యక్తిగత మార్గదర్శకత్వం & బోధన' : 'Student Tutoring & Mentorship Circle'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/child-education-study-circle.jpg"
                alt="Rural children learning together in village study circle"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'గ్రామీణ అభ్యాస కేంద్రం' : 'Rural Children Learning Center'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/child-education-village-school-kit.jpg"
                alt="Free school bags, slate and educational kits distribution"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'ఉచిత విద్యా సామగ్రి & పుస్తకాల పంపిణీ' : 'School Study Kits & Slate Distribution'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/child-education-evening-classes.jpg"
                alt="Evening tutoring classes and homework help for village children"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'సాయంత్రపు ట్యూషన్ తరగతులు' : 'Evening Tutoring & Homework Circle'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-md border border-forest-100 aspect-[4/3] group relative">
              <img
                src="/assets/images/real/child-education-books-distribution.jpg"
                alt="Handing over notebooks and learning supplies to students"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isTelugu ? 'నోట్‌బుక్స్ & విద్యా సహాయ వితరణ' : 'Notebooks & Educational Support Handover'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Protection & Ethics */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-forest-100 shadow-md space-y-4 mb-16">
          <div className="flex items-center gap-3 text-forest-800">
            <ShieldAlert className="w-6 h-6 text-gold-600" />
            <h3 className="text-xl font-bold font-display">
              {isTelugu ? 'పిల్లల భద్రత & గోప్యతా రక్షణ విధానం' : 'Child Protection & Ethical Privacy Commitment'}
            </h3>
          </div>
          <p className="text-sm text-charcoal-600 leading-relaxed">
            {isTelugu
              ? 'వెన్నెలా డెవలప్‌మెంట్ సొసైటీ ప్రతి చిన్నారి గౌరవానికి అత్యున్నత ప్రాధాన్యత ఇస్తుంది. బాలల హక్కుల పరిరక్షణ చట్టాల ప్రకారం పిల్లల వ్యక్తిగత వివరాలను, సున్నితమైన సమాచారాన్ని బహిరంగపరచము. అన్ని ఫోటోలు మరియు విజయ గాథలు తల్లిదండ్రుల స్వచ్ఛంద అనుమతితోనే తీసుకోబడ్డాయి.'
              : 'Vennela Rural & Urban Development Society, Adoni strictly complies with child protection guidelines. We do not exploit or publicly expose vulnerable children\'s private records. All classroom photography is published with verified parental and community consent.'}
          </p>
        </div>

        {/* Donation Action Card */}
        <div className="bg-gradient-to-r from-forest-900 to-forest-800 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <Heart className="w-12 h-12 text-gold-400 mx-auto fill-gold-400" />
          <h3 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'ఒక బిడ్డ చదువుకు భరోసా ఇవ్వండి' : 'Support a Child’s Dream of Education'}
          </h3>
          <p className="text-sm sm:text-base text-forest-200 max-w-2xl mx-auto">
            {isTelugu
              ? 'రూ. 500 సహాయంతో ఒక విద్యార్థికి విద్యా సామగ్రి, బ్యాగ్ అందించవచ్చు. రూ. 1,000 తో మూడు నెలల ట్యూషన్ సదుపాయం కల్పించవచ్చు.'
              : 'A contribution of ₹500 provides an entire annual school kit and notebooks for a village student. ₹1,000 supports dedicated after-school coaching.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/donate"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-lg transition-transform hover:scale-105"
            >
              {t('header.donate')}
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-cream-100 font-semibold text-sm border border-white/20 transition-colors"
            >
              {isTelugu ? 'టీచర్‌గా వాలంటీర్ అవ్వండి' : 'Volunteer as a Teacher'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
