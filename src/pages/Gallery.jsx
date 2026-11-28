import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Eye,
  X,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Sparkles,
  Award,
  Video
} from 'lucide-react';
import { Link } from 'react-router-dom';

function SafeImage({ src, fallback, alt, className = '', ...props }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        if (fallback && !e.currentTarget.dataset.fallbackTried) {
          e.currentTarget.dataset.fallbackTried = 'true';
          e.currentTarget.src = fallback;
        }
      }}
      {...props}
    />
  );
}

export default function Gallery() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeModalItem, setActiveModalItem] = useState(null);

  // 100% Real Fieldwork, Awards & Ground Action Photographs (Kurnool & Gudipadu, AP)
  const galleryItems = [
    // --- 1. AWARDS, DIGNITARIES & RECOGNITION ---
    {
      id: 1,
      src: '/assets/images/logo/makshglobalfoundation.jpeg',
      fallback: '/assets/images/real/makshglobalfoundation.jpeg',
      category: 'awards',
      titleEn: 'Maksh Global Foundation South India Awards Presentation',
      titleTe: 'మాక్ష్ గ్లోబల్ ఫౌండేషన్ సౌత్ ఇండియా అవార్డ్స్ ప్రతిష్టాత్మక గౌరవం',
      descEn: 'Smt. Vennela receiving the prestigious Kamadhenu golden memento and official citation honoring grassroots humanitarian service.',
      descTe: 'నిరుపేదల అభ్యున్నతికి చేసిన విశేష సేవలకు గాను కామధేను బంగారు జ్ఞాపికతో సత్కరించిన మాక్ష్ గ్లోబల్ ఫౌండేషన్.'
    },
    {
      id: 2,
      src: '/assets/images/logo/speaker-presentation.jpeg',
      fallback: '/assets/images/real/speaker-presentation.jpeg',
      category: 'awards',
      titleEn: 'Best Leadership Award Ceremony by Maksh Global Foundation',
      titleTe: 'మాక్ష్ గ్లోబల్ ఫౌండేషన్ ద్వారా ఉత్తమ నాయకత్వ పురస్కార సత్కారం',
      descEn: 'Honored on stage for exceptional community service, women empowerment, and dedicated rural welfare across Andhra Pradesh.',
      descTe: 'ఆంధ్రప్రదేశ్‌లో మహిళా సాధికారత మరియు నిస్వార్థ గ్రామీణ సంక్షేమ సేవలకు గాను ప్రముఖుల చేతుల మీదుగా పురస్కారం.'
    },
    {
      id: 3,
      src: '/assets/images/logo/celebrities.jpeg',
      fallback: '/assets/images/real/celebrities.jpeg',
      category: 'awards',
      titleEn: 'State Dignitaries & Cultural Luminaries at Telugu University',
      titleTe: 'తెలుగు విశ్వవిద్యాలయం వేదికపై విశిష్ట ప్రముఖుల సమక్షంలో సన్మానం',
      descEn: 'Celebrated alongside distinguished social leaders, artists, and public figures at Potti Sreeramulu Telugu University auditorium.',
      descTe: 'పొట్టి శ్రీరాములు తెలుగు విశ్వవిద్యాలయం ఆడిటోరియంలో ప్రజా ప్రముఖులు, సామాజిక నాయకుల సమక్షంలో ఘన సత్కారం.'
    },
    {
      id: 4,
      src: '/assets/images/logo/vennela-founder.jpeg',
      fallback: '/assets/images/real/vennela-founder.jpeg',
      category: 'awards',
      titleEn: 'Founder Smt. Vennela — Keynote Address & Leadership Honor',
      titleTe: 'శ్రీమతి వెన్నెలా గారి ప్రసంగం — ఉత్తమ నాయకత్వ సత్కారం',
      descEn: 'Founder Smt. Vennela addressing the audience after receiving the State Leadership Award for dedicated grassroots social service.',
      descTe: 'గ్రామీణ ప్రాంతాల్లో విశేష సేవలు అందించినందుకు ఉత్తమ నాయకత్వ పురస్కారం అందుకుంటూ ప్రసంగిస్తున్న శ్రీమతి వెన్నెలా గారు.'
    },
    {
      id: 5,
      src: '/assets/images/real/founder-smt-vennela-dignitary.jpg',
      fallback: '/assets/images/logo/speaker-presentation.jpeg',
      category: 'awards',
      titleEn: 'Presentation of Leadership Citation & Commendation',
      titleTe: 'నాయకత్వ ప్రశంసా పత్రం మరియు జ్ఞాపిక అందజేత',
      descEn: 'Community elders and award panel presenting official citation recognizing transparent non-profit service in Kurnool.',
      descTe: 'కర్నూలు జిల్లాలో నిస్వార్థ సేవలను ప్రశంసిస్తూ సంస్థకు అధికారిక ప్రశంసా పత్రం అందజేస్తున్న దృశ్యం.'
    },

    // --- 2. DISTRICT COURT LEGAL AID & DLSA RALLY ---
    {
      id: 6,
      src: '/assets/images/real/hero-kurnool-court-rally.jpg',
      fallback: '/assets/images/logo/kurnool-court-rally.jpeg',
      category: 'legal',
      titleEn: 'National Legal Services Day Rally — Kurnool District Court',
      titleTe: 'జాతీయ న్యాయ సేవా దినోత్సవం — జిల్లా కోర్టు, కర్నూలు',
      descEn: 'Official legal awareness procession organized with District Legal Services Authority (DLSA) Kurnool, led by Principal District Judge and Founder Smt. Vennela.',
      descTe: 'కర్నూలు జిల్లా న్యాయ సేవా అధికార సంస్థ ఆధ్వర్యంలో జిల్లా కోర్టు భవనాల వద్ద నిర్వహించిన అధికారిక న్యాయ అవగాహన ర్యాలీ.'
    },
    {
      id: 7,
      src: '/assets/images/real/subpage-hero-court-arch.jpg',
      fallback: '/assets/images/real/kurnool-court-arch-procession.jpg',
      category: 'legal',
      titleEn: 'Court Archway Procession — Kurnool District Court',
      titleTe: 'కర్నూలు జిల్లా కోర్టు భవనాల ప్రధాన ద్వార ర్యాలీ',
      descEn: 'Legal awareness procession passing through the grand historic arch of the Kurnool District Court premises.',
      descTe: 'న్యాయ విజ్ఞాన ప్రచారంలో భాగంగా కర్నూలు జిల్లా కోర్టు ప్రధాన ద్వారం వద్ద నిర్వహించిన మహా ర్యాలీ.'
    },
    {
      id: 8,
      src: '/assets/images/real/kurnool-court-dlsa-meeting.jpg',
      fallback: '/assets/images/real/kurnool-dlsa-community-meeting.jpg',
      category: 'legal',
      titleEn: 'DLSA Community Legal Literacy Convention',
      titleTe: 'న్యాయ సేవా అధికార సంస్థ ప్రజా చైతన్య సదస్సు',
      descEn: 'Convention hall gathering of citizens, women advocates, and judges discussing legal aid access and welfare schemes.',
      descTe: 'కర్నూలు జిల్లా న్యాయ సేవా అధికార సంస్థ ఆధ్వర్యంలో పౌరులు మరియు మహిళా ప్రతినిధులతో నిర్వహించిన న్యాయ విజ్ఞాన సదస్సు.'
    },
    {
      id: 9,
      src: '/assets/images/real/kurnool-court-dlsa-speaker.jpg',
      fallback: '/assets/images/real/kurnool-court-dlsa-meeting.jpg',
      category: 'legal',
      titleEn: 'DLSA Judicial Officer Addressing Welfare Entitlements',
      titleTe: 'న్యాయమూర్తి గారి ప్రసంగం — న్యాయ సేవల ప్రాముఖ్యత',
      descEn: 'Senior judicial officer explaining free legal aid provisions and public welfare grievance redressal mechanisms.',
      descTe: 'నిరుపేదలకు ఉచిత న్యాయ సహాయం మరియు ప్రభుత్వ సంక్షేమ పథకాల హక్కులపై న్యాయాధికారి గారి మార్గదర్శక ప్రసంగం.'
    },
    {
      id: 10,
      src: '/assets/images/real/kurnool-court-rally-banner.jpg',
      fallback: '/assets/images/logo/kurnool-court-rally.jpeg',
      category: 'legal',
      titleEn: 'Official Procession Banner — National Legal Services Day',
      titleTe: 'జిల్లా న్యాయ సేవా అధికార సంస్థ అధికారిక బ్యానర్ ప్రదర్శన',
      descEn: 'Judicial officers, advocates, and Vennela Society volunteers marching together carrying the National Legal Services Day banner.',
      descTe: 'న్యాయాధికారులు, న్యాయవాదులు మరియు వెన్నెలా వాలంటీర్లు కలిసి చట్టపరమైన హక్కులపై నిర్వహించిన చైతన్య యాత్ర.'
    },
    {
      id: 11,
      src: '/assets/images/real/kurnool-dlsa-community-meeting.jpg',
      fallback: '/assets/images/real/kurnool-court-dlsa-meeting.jpg',
      category: 'legal',
      titleEn: 'Community Legal Literacy & Entitlements Outreach',
      titleTe: 'గ్రామీణ ప్రజలకు చట్టపరమైన హక్కుల అవగాహన సదస్సు',
      descEn: 'Grassroots awareness workshop ensuring rural families understand lok adalats, victim compensation, and state rights.',
      descTe: 'లోక్ అదాలత్ మరియు ఉచిత న్యాయ సలహాలపై గ్రామీణ ప్రజలకు మార్గదర్శకత్వం అందించిన సదస్సు.'
    },
    {
      id: 12,
      src: '/assets/images/real/kurnool-legal-services-day-rally.jpg',
      fallback: '/assets/images/real/hero-kurnool-court-rally.jpg',
      category: 'legal',
      titleEn: 'Legal Aid Awareness March Along Court Boulevard',
      titleTe: 'కోర్టు ప్రాంగణం వద్ద న్యాయ చైతన్య పాదయాత్ర',
      descEn: 'Marchers raising awareness on justice for all and equal constitutional protections for underprivileged rural citizens.',
      descTe: 'పేద ప్రజలకు సమాన న్యాయం మరియు చట్టపరమైన సంరక్షణ కల్పించాలనే నినాదంతో నిర్వహించిన పాదయాత్ర.'
    },

    // --- 3. CHILD EDUCATION & STUDENT STUDY CIRCLES ---
    {
      id: 129,
      src: '/assets/images/real/program-child-education.jpg',
      fallback: '/assets/images/real/child-education-hero.jpg',
      category: 'education',
      titleEn: 'Rural School Children Mentorship & Learning Program',
      titleTe: 'గ్రామీణ పాఠశాల పిల్లల విద్యా వికాస అభ్యాస కేంద్రం',
      descEn: 'Underprivileged rural children with colorful backpacks and notebooks guided by caring mentors in village study circle.',
      descTe: 'గ్రామీణ విద్యార్థులకు ఉచిత బ్యాగులు, పుస్తకాలు మరియు స్నేహపూర్వక మార్గదర్శకత్వం అందిస్తున్న దృశ్యం.'
    },
    {
      id: 13,
      src: '/assets/images/real/gudipadu-village-stone-bench-study.jpg',
      fallback: '/assets/images/real/child-education-student-mentoring.jpg',
      category: 'education',
      titleEn: 'Village Stone Bench Open Study Circle in Gudipadu',
      titleTe: 'గుడిపాడు గ్రామంలో రాతి బల్లపై పిల్లల అభ్యాసం',
      descEn: 'Rural students practicing handwriting and reading during community volunteer tutoring in Gudipadu village.',
      descTe: 'గ్రామ ప్రాంగణంలో రాతి బల్లపై కూర్చొని అక్షరాభ్యాసం మరియు చదువు నేర్చుకుంటున్న గ్రామీణ బాలలు.'
    },
    {
      id: 14,
      src: '/assets/images/real/child-education-student-mentoring.jpg',
      fallback: '/assets/images/real/gudipadu-village-stone-bench-study.jpg',
      category: 'education',
      titleEn: 'Student Mentoring & Volunteer Academic Guidance',
      titleTe: 'విద్యార్థులకు వ్యక్తిగత మార్గదర్శకత్వం & బోధన',
      descEn: 'Smt. Vennela and community volunteers providing dedicated subject mentoring and study kits to village school children.',
      descTe: 'గ్రామీణ పాఠశాల విద్యార్థులకు వ్యక్తిగతంగా పాఠాలు బోధిస్తూ, విద్యా సామగ్రిని అందజేస్తున్న దృశ్యం.'
    },
    {
      id: 15,
      src: '/assets/images/real/child-education-study-circle.jpg',
      fallback: '/assets/images/real/gudipadu-village-stone-bench-study.jpg',
      category: 'education',
      titleEn: 'Rural Children Community Study Circle',
      titleTe: 'గ్రామీణ పిల్లల సామూహిక అభ్యాస కేంద్రం',
      descEn: 'Underprivileged village children sitting together for evening homework help and foundational literacy.',
      descTe: 'సాయంత్రం వేళల్లో గ్రామ బడి పిల్లలంతా కలిసి చదువుకుంటూ సందేహాలు నివృత్తి చేసుకుంటున్న అధ్యయన కేంద్రం.'
    },
    {
      id: 151,
      src: '/assets/images/real/child-education-village-school-kit.jpg',
      fallback: '/assets/images/real/child-education-books-distribution.jpg',
      category: 'education',
      titleEn: 'School Bags, Slate & Educational Kits Distribution',
      titleTe: 'ఉచిత విద్యా సామగ్రి, పలకలు & పుస్తకాల పంపిణీ',
      descEn: 'Distributing sturdy school bags, slates, and learning materials to ensure zero primary school dropouts.',
      descTe: 'నిరుపేద విద్యార్థులకు స్కూల్ బ్యాగులు, పలకలు, నోట్‌బుక్స్ అందించి బడికి క్రమంగా వెళ్లేలా ప్రోత్సాహం.'
    },
    {
      id: 152,
      src: '/assets/images/real/child-education-evening-classes.jpg',
      fallback: '/assets/images/real/child-education-study-circle.jpg',
      category: 'education',
      titleEn: 'Evening Community Tutoring & Literacy Classes',
      titleTe: 'సాయంత్రపు ట్యూషన్ తరగతులు & విద్యార్థుల హాజరు',
      descEn: 'Village evening study hours ensuring agricultural daily-wage workers children complete homework and revisions.',
      descTe: 'వ్యవసాయ కూలీల పిల్లలు చదువులో వెనుకబడకుండా ప్రతిరోజూ సాయంత్రం నిర్వహిస్తున్న ఉచిత ట్యూషన్లు.'
    },
    {
      id: 153,
      src: '/assets/images/real/child-education-books-distribution.jpg',
      fallback: '/assets/images/real/gudipadu-village-youth-verification.jpg',
      category: 'education',
      titleEn: 'Notebooks & Study Materials Handover to Rural Students',
      titleTe: 'నోట్‌బుక్స్ & విద్యా సహాయ సామగ్రి అందజేత',
      descEn: 'Handing over essential writing notebooks and textbooks directly to motivated rural students.',
      descTe: 'గ్రామంలోని ప్రతిభావంతులైన పేద విద్యార్థులకు నోట్‌బుక్స్ మరియు స్టేషనరీ కిట్లు అందజేస్తున్న క్షణం.'
    },
    {
      id: 154,
      src: '/assets/images/real/gudipadu-village-youth-verification.jpg',
      fallback: '/assets/images/real/gudipadu-village-stone-bench-study.jpg',
      category: 'education',
      titleEn: 'Youth Education Enrollment & Progress Monitoring',
      titleTe: 'యువత విద్యా ప్రవేశాలు & హాజరు పర్యవేక్షణ',
      descEn: 'Reviewing school attendance records and dropout prevention with village youth outside residence.',
      descTe: 'పాఠశాల మానేసిన పిల్లలను తిరిగి చేర్పించేందుకు ఇంటింటి వద్ద విద్యార్థుల నమోదు వివరాల సేకరణ.'
    },

    // --- 4. FOOD SUPPORT & ANNADANAM ---
    {
      id: 16,
      src: '/assets/images/real/program-food-ration-support.jpg',
      fallback: '/assets/images/real/gudipadu-village-neem-tree-ration.jpg',
      category: 'food',
      titleEn: 'Essential Ration & Food Kits Handover to Poor Families',
      titleTe: 'నిరుపేద కుటుంబాలకు నిత్యావసర సరుకులు & ఆహార పంపిణీ',
      descEn: 'Distributing essential groceries and nutritious ration packages to destitute rural elders and families.',
      descTe: 'ఆకలితో ఉన్న పేద కుటుంబాలకు మరియు వృద్ధులకు నిత్యావసర సరుకులు మరియు ఆహార పంపిణీ.'
    },
    {
      id: 17,
      src: '/assets/images/real/gudipadu-village-neem-tree-ration.jpg',
      fallback: '/assets/images/real/program-food-ration-support.jpg',
      category: 'food',
      titleEn: 'Village Ration Distribution Under Neem Tree in Gudipadu',
      titleTe: 'గుడిపాడు గ్రామంలో వేపచెట్టు నీడన నిత్యావసరాల వితరణ',
      descEn: 'Delivering essential groceries and nutritious ration packages to destitute rural elders in Gudipadu village.',
      descTe: 'గుడిపాడు గ్రామంలో వేపచెట్టు నీడన నిరుపేద వృద్ధురాలికి నిత్యావసర సరుకులు మరియు సహాయ పత్రాలు అందజేస్తున్న దృశ్యం.'
    },
    {
      id: 18,
      src: '/assets/images/gallery/WhatsApp Image 2026-11-27 at 21.18.50.jpeg',
      fallback: '/assets/images/real/program-food-ration-support.jpg',
      category: 'food',
      titleEn: 'Warm Fresh Meals Annadanam for Destitute Seniors',
      titleTe: 'నిరాశ్రయులైన వృద్ధులకు వేడి వేడి అన్నదానం',
      descEn: 'Serving hot, hygienic, and nutritious meals directly to frail senior citizens with loving care and dignity.',
      descTe: 'ఆశ్రయం లేని నిస్సహాయ వృద్ధులకు ప్రేమతో మరియు పరిశుభ్రంగా వేడి భోజనాన్ని వడ్డిస్తున్న దృశ్యం.'
    },
    {
      id: 19,
      src: '/assets/images/gallery/WhatsApp Image 2026-11-27 at 21.18.49 (1).jpeg',
      fallback: '/assets/images/real/program-food-ration-support.jpg',
      category: 'food',
      titleEn: 'Monthly Staple Grocery Kits — Rice & Pulses Supply',
      titleTe: 'నెలవారీ బియ్యం, పప్పులు & కిరాణా సరుకుల కిట్ల పంపిణీ',
      descEn: 'Delivering comprehensive dry ration bags containing rice, toor dal, cooking oil, and salt directly to rural households.',
      descTe: 'పేద గృహాలకు నెలకు సరిపడా బియ్యం, పప్పుల సరుకుల కిట్లను స్వయంగా అందజేస్తున్న దృశ్యం.'
    },
    {
      id: 20,
      src: '/assets/images/gallery/WhatsApp Image 2026-11-27 at 21.18.51 (1).jpeg',
      fallback: '/assets/images/real/gudipadu-village-neem-tree-ration.jpg',
      category: 'food',
      titleEn: 'Direct Food Package Handover to Rural Elders',
      titleTe: 'గ్రామీణ వృద్ధులకు ఆహార ప్యాకెట్ల ప్రత్యక్ష పంపిణీ',
      descEn: 'Providing emergency nourishment and healthy food packets to frail seniors unable to cook for themselves.',
      descTe: 'వంట చేసుకోలేని స్థితిలో ఉన్న వృద్ధులకు పోషకమైన ఆహార ప్యాకెట్లను నేరుగా అందజేస్తున్న దృశ్యం.'
    },

    // --- 5. ELDERLY CARE & SHELTER ---
    {
      id: 21,
      src: '/assets/images/real/program-elderly-care.jpg',
      fallback: '/assets/images/real/gudipadu-village-elderly-charpoy.jpg',
      category: 'elderly',
      titleEn: 'Loving Senior Citizen Pension Assistance on Charpoy',
      titleTe: 'వృద్ధురాలి యోగక్షేమాలు & పింఛన్ నమోదు',
      descEn: 'Smt. Vennela sitting alongside an elderly village grandmother on a charpoy reviewing pension documentation.',
      descTe: 'మంచంపై కూర్చున్న వృద్ధురాలిని ఆప్యాయంగా పలకరించి ప్రభుత్వ పింఛన్ దరఖాస్తును నమోదు చేస్తున్న వెన్నెలా గారు.'
    },
    {
      id: 22,
      src: '/assets/images/real/elderly-porch-survey.jpg',
      fallback: '/assets/images/real/program-elderly-care.jpg',
      category: 'elderly',
      titleEn: 'Doorstep Senior Welfare Listening Session',
      titleTe: 'ఇంటి గుమ్మం వద్ద వృద్ధుల సమస్యల వినతి',
      descEn: 'Smt. Vennela sitting on porch steps with village grandmother checking medical and social welfare needs.',
      descTe: 'గ్రామంలోని ఇంటి మెట్లపై కూర్చుని వృద్ధురాలి ఆరోగ్య మరియు పింఛన్ సమస్యలను నమోదు చేస్తున్న దృశ్యం.'
    },
    {
      id: 23,
      src: '/assets/images/real/elderly-farmer-verification.jpg',
      fallback: '/assets/images/real/story-elderly-pension.jpg',
      category: 'elderly',
      titleEn: 'Senior Farmer Welfare Card & Passbook Verification',
      titleTe: 'వృద్ధ రైతు గుర్తింపు కార్డు పరిశీలన',
      descEn: 'Assisting senior rural farmers with welfare passbook and document validation at their home.',
      descTe: 'గ్రామీణ వృద్ధ రైతుకు సంబంధించిన పత్రాలను స్వయంగా పరిశీలిస్తూ సంక్షేమ తోడ్పాటు అందిస్తున్న దృశ్యం.'
    },
    {
      id: 24,
      src: '/assets/images/real/story-elderly-pension.jpg',
      fallback: '/assets/images/real/gudipadu-village-elder-porch.jpg',
      category: 'elderly',
      titleEn: 'Direct Rural Pension Facilitation on Porch',
      titleTe: 'పల్లెటూరి వృద్ధుడితో ముఖాముఖి సంభాషణ',
      descEn: 'GPS-verified field interview with elderly village resident to secure uninterrupted pension benefits.',
      descTe: 'గుడిపాడు గ్రామంలో ఇంటి అరుగుపై కూర్చున్న వృద్ధుడితో మాట్లాడి పింఛన్ నమోదు చేస్తున్న దృశ్యం.'
    },
    {
      id: 25,
      src: '/assets/images/real/gudipadu-village-doorstep-elder.jpg',
      fallback: '/assets/images/real/program-elderly-care.jpg',
      category: 'elderly',
      titleEn: 'Doorstep Elder Healthcare Check & Medicine Assistance',
      titleTe: 'ఇంటి వద్ద వృద్ధుల ఆరోగ్య పరిస్థితి పరిశీలన',
      descEn: 'Inquiring about chronic ailments, mobility challenges, and delivering essential geriatric supplies in Gudipadu.',
      descTe: 'నడవలేని వృద్ధుల వద్దకే వెళ్లి బీపీ, కీళ్ల నొప్పుల మందులు మరియు పోషకాహార అవసరాలను తెలుసుకుంటున్న దృశ్యం.'
    },
    {
      id: 26,
      src: '/assets/images/real/gudipadu-village-elderly-charpoy.jpg',
      fallback: '/assets/images/real/program-elderly-care.jpg',
      category: 'elderly',
      titleEn: 'Elder Care Dialogue on Village Charpoy',
      titleTe: 'పల్లె మంచంపై వృద్ధురాలితో ఆత్మీయ సంభాషణ',
      descEn: 'Sitting beside a bedridden village elder, ensuring complete emotional comfort and shelter dignity.',
      descTe: 'ఆదరణ కరువైన వృద్ధురాలికి మేమున్నామనే భరోసా కల్పిస్తూ ఆత్మీయంగా సంభాషిస్తున్న వెన్నెలా గారు.'
    },
    {
      id: 27,
      src: '/assets/images/real/gudipadu-village-elder-porch.jpg',
      fallback: '/assets/images/real/story-elderly-pension.jpg',
      category: 'elderly',
      titleEn: 'Porch Elder Welfare Interview & Identity Check',
      titleTe: 'అరుగుపై వృద్ధుడి సంక్షేమ పత్రాల ధృవీకరణ',
      descEn: 'Helping an elderly villager verify Aadhaar and bank linking to avoid pension disqualification.',
      descTe: 'బ్యాంకు ఖాతాకు ఆధార్ లింక్ చేసి ప్రభుత్వ పింఛన్ సక్రమంగా అందేలా సహకరిస్తున్న దృశ్యం.'
    },
    {
      id: 28,
      src: '/assets/images/real/gudipadu-village-elder-standing.jpg',
      fallback: '/assets/images/real/elderly-farmer-verification.jpg',
      category: 'elderly',
      titleEn: 'Village Senior Living Support Assessment',
      titleTe: 'గ్రామ వృద్ధుడి నివాస సంక్షేమ సర్వే',
      descEn: 'Assessing dwelling conditions and nutritional support for elderly residents living alone in rural hamlets.',
      descTe: 'ఒంటరిగా జీవిస్తున్న వృద్ధుల నివాస పరిస్థితిని పరిశీలించి ఆహార మరియు ఆశ్రయ భద్రత కల్పిస్తున్న దృశ్యం.'
    },
    {
      id: 29,
      src: '/assets/images/real/gudipadu-village-steps-elderly.jpg',
      fallback: '/assets/images/real/elderly-porch-survey.jpg',
      category: 'elderly',
      titleEn: 'Supporting Rural Elder on Village Steps',
      titleTe: 'ఇంటి మెట్లపై నిస్సహాయ వృద్ధురాలికి సాంత్వన',
      descEn: 'Providing warm compassionate reassurance and winter protection assistance to vulnerable village elders.',
      descTe: 'ఇంటి గుమ్మం మెట్లపై కూర్చున్న వృద్ధురాలికి ధైర్యం చెబుతూ దుప్పట్లు, మందుల సహాయం అందిస్తున్న దృశ్యం.'
    },
    {
      id: 30,
      src: '/assets/images/real/vennela-elderly-welfare-survey.jpg',
      fallback: '/assets/images/real/program-elderly-care.jpg',
      category: 'elderly',
      titleEn: 'Elder Welfare Documentation by Founder Smt. Vennela',
      titleTe: 'శ్రీమతి వెన్నెలా గారిచే వృద్ధుల సంక్షేమ దరఖాస్తు నమోదు',
      descEn: 'Documenting the medical history and destitute status of rural elders for direct society sanctuary admission.',
      descTe: 'ఆశ్రయం అవసరమైన నిరుపేద వృద్ధులను సంస్థ వృద్ధాశ్రమంలో చేర్చుకునేందుకు వివరాలు సేకరిస్తున్న దృశ్యం.'
    },

    // --- 6. WOMEN EMPOWERMENT & TAILORING ---
    {
      id: 31,
      src: '/assets/images/real/women-tailoring-training-center.jpg',
      fallback: '/assets/images/real/gudipadu-village-sewing-machine-house.jpg',
      category: 'women',
      titleEn: 'Women Vocational Tailoring Academy & Sewing Training',
      titleTe: 'మహిళా ఉచిత కుట్టు శిక్షణ కేంద్రం — స్వయం ఉపాధి తరగతులు',
      descEn: 'Rural women actively learning tailoring and stitching on sewing machines under Vennela Society free vocational training program.',
      descTe: 'వెన్నెలా సొసైటీ ద్వారా గ్రామీణ మహిళలకు కుట్టుమిషన్లపై ప్రత్యక్ష శిక్షణ ఇస్తూ స్వయం ఉపాధి కల్పిస్తున్న దృశ్యం.'
    },
    {
      id: 32,
      src: '/assets/images/real/donation-welfare-support.jpg',
      fallback: '/assets/images/real/program-women-empowerment.jpg',
      category: 'women',
      titleEn: 'Women Livelihood & Tailoring Community Review',
      titleTe: 'మహిళా కుట్టు మరియు ఉపాధి సమీక్ష',
      descEn: 'Women gathering around the courtyard examining textiles, tailoring materials, and welfare applications.',
      descTe: 'గ్రామీణ మహిళలకు కుట్టు నైపుణ్యాలు మరియు జీవనోపాధి కార్యక్రమాలపై ప్రత్యక్ష చర్చ.'
    },
    {
      id: 33,
      src: '/assets/images/real/story-women-empowerment.jpg',
      fallback: '/assets/images/real/gudipadu-village-blue-house.jpg',
      category: 'women',
      titleEn: 'Rural Woman Tailoring & Enterprise Doorstep Check',
      titleTe: 'నీలి రంగు ఇంటి వద్ద మహిళా సర్వే',
      descEn: 'Smt. Vennela conducting livelihood survey with rural woman in front of blue village dwelling.',
      descTe: 'నీలి రంగు గోడల ఇంటి వద్ద నిలబడిన మహిళకు స్వయం ఉపాధి మరియు టైలరింగ్ తోడ్పాటును వివరిస్తున్న దృశ్యం.'
    },
    {
      id: 34,
      src: '/assets/images/real/gudipadu-village-four-women-leaders.jpg',
      fallback: '/assets/images/real/program-women-empowerment.jpg',
      category: 'women',
      titleEn: 'Four Rural Women Leaders with Pragathi Grameena Records',
      titleTe: 'ప్రగతి గ్రామీణ రికార్డులతో నలుగురు మహిళా నాయకురాళ్ళు',
      descEn: 'Self-help group women leaders reviewing monthly micro-savings and vocational tailoring progress in Gudipadu.',
      descTe: 'గుడిపాడు గ్రామంలో స్వయం ఉపాధి పొదుపు మరియు కుట్టు శిక్షణ సాధించిన మహిళా నాయకురాళ్ల సమావేశం.'
    },
    {
      id: 35,
      src: '/assets/images/real/gudipadu-village-sewing-machine-house.jpg',
      fallback: '/assets/images/real/program-rural-development.jpg',
      category: 'women',
      titleEn: 'Sewing Machine Micro-Livelihood Unit in Village Home',
      titleTe: 'గ్రామ నివాసంలో కుట్టుమిషన్ స్వయం ఉపాధి కేంద్రం',
      descEn: 'Inspecting operational sewing machine unit empowering a rural homemaker to generate daily independent income.',
      descTe: 'ఇంటి వద్దే కుట్టుమిషన్ ద్వారా బట్టలు కుడుతూ గౌరవప్రదమైన ఆదాయాన్ని సంపాదిస్తున్న గ్రామీణ మహిళ.'
    },
    {
      id: 36,
      src: '/assets/images/real/gudipadu-village-women-textiles.jpg',
      fallback: '/assets/images/real/donation-welfare-support.jpg',
      category: 'women',
      titleEn: 'Textile Material Consultation & Garment Design Training',
      titleTe: 'వస్త్రాల ఎంపిక మరియు వృత్తి నైపుణ్య శిక్షణ',
      descEn: 'Teaching rural women precise cutting patterns, blouse stitching, and school uniform contract preparation.',
      descTe: 'మహిళలకు ఆధునిక కట్టింగ్ డిజైన్లు మరియు ఆర్డర్లు పూర్తి చేసే నైపుణ్యాలను నేర్పిస్తున్న శిక్షణా కేంద్రం.'
    },
    {
      id: 37,
      src: '/assets/images/real/gudipadu-village-blue-house.jpg',
      fallback: '/assets/images/real/story-women-empowerment.jpg',
      category: 'women',
      titleEn: 'Doorstep Women Empowerment Dialogue in Gudipadu',
      titleTe: 'గుడిపాడు పల్లెలో మహిళలతో ముఖాముఖి సంభాషణ',
      descEn: 'Encouraging single mothers and destitute rural women to join free vocational training courses for self-reliance.',
      descTe: 'ఆర్థిక ఇబ్బందుల్లో ఉన్న ఒంటరి మహిళలకు ఉచిత కుట్టు శిక్షణ ద్వారా భవిష్యత్తుకు భరోసా కల్పిస్తున్న దృశ్యం.'
    },

    // --- 7. RURAL DEVELOPMENT & VILLAGE FIELD SURVEYS ---
    {
      id: 38,
      src: '/assets/images/real/program-rural-development.jpg',
      fallback: '/assets/images/real/gudipadu-village-sewing-machine-house.jpg',
      category: 'rural',
      titleEn: 'Rural Household Infrastructure & Livelihood Audit',
      titleTe: 'గ్రామీణ కుటుంబ జీవనోపాధి & మౌలిక వసతుల గణన',
      descEn: 'Interviewing village resident outside home with sewing machine visible, surveying sanitation and employment.',
      descTe: 'కుట్టుమిషన్ ఉన్న ఇంటి బయట గ్రామస్తుడితో మాట్లాడి జీవనోపాధి అవసరాలను నమోదు చేస్తున్న దృశ్యం.'
    },
    {
      id: 39,
      src: '/assets/images/real/volunteer-community-survey.jpg',
      fallback: '/assets/images/real/gudipadu-village-street-survey.jpg',
      category: 'rural',
      titleEn: 'Village Youth Welfare Signature & Consent Drive',
      titleTe: 'గ్రామ యువకుల సంక్షేమ దరఖాస్తు సంతకాల ప్రక్రియ',
      descEn: 'Community volunteers guiding village youth through official documentation and scheme registration.',
      descTe: 'గుడిపాడు గ్రామంలో యువకులకు ప్రభుత్వ సంక్షేమ దరఖాస్తులపై మార్గదర్శకత్వం అందిస్తున్న వాలంటీర్లు.'
    },
    {
      id: 40,
      src: '/assets/images/real/story-aadhaar-verification.jpg',
      fallback: '/assets/images/real/founder-smt-vennela-doorstep.jpg',
      category: 'rural',
      titleEn: 'Aadhaar Beneficiary Verification on Village Cot',
      titleTe: 'మంచంపై ఆధార్ కార్డుల ప్రత్యక్ష ధృవీకరణ',
      descEn: 'Cross-verifying Aadhaar card details with rural mother to ensure authentic government DBT transfers.',
      descTe: 'నిరుపేద తల్లి ఆధార్ కార్డు వివరాలను పరిశీలించి ప్రభుత్వ సంక్షేమ పథకానికి ధృవీకరిస్తున్న దృశ్యం.'
    },
    {
      id: 41,
      src: '/assets/images/real/vennela-fieldwork-gudipadu-geotag.jpg',
      fallback: '/assets/images/real/founder-smt-vennela.jpg',
      category: 'rural',
      titleEn: 'GPS Geotagged Fieldwork Verification in Gudipadu',
      titleTe: 'గుడిపాడు గ్రామంలో జీపీఎస్ జియో-ట్యాగ్డ్ క్షేత్ర సర్వే',
      descEn: 'Founder Smt. Vennela conducting transparent, GPS-logged household surveys across village wards.',
      descTe: 'పారదర్శకమైన సాంఘిక సేవల కోసం గుడిపాడు గ్రామంలో స్వయంగా ఇంటింటి సర్వే నిర్వహిస్తున్న వెన్నెలా గారు.'
    },
    {
      id: 42,
      src: '/assets/images/real/vennela-aadhaar-pension-verification.jpg',
      fallback: '/assets/images/real/story-aadhaar-verification.jpg',
      category: 'rural',
      titleEn: 'Doorstep Pension Documentation & Aadhaar Biometric Support',
      titleTe: 'ఇంటింటి వద్ద ఆధార్ మరియు పింఛన్ పత్రాల పరిశీలన',
      descEn: 'Ensuring bedridden rural beneficiaries receive direct state welfare without exploitation or intermediary cuts.',
      descTe: 'మధ్యవర్తుల ప్రమేయం లేకుండా ప్రభుత్వ సాయం నిరుపేదలకు నేరుగా అందేలా పత్రాలను పరిశీలిస్తున్న దృశ్యం.'
    },
    {
      id: 43,
      src: '/assets/images/real/vennela-village-household-survey.jpg',
      fallback: '/assets/images/real/gudipadu-village-pathway-survey.jpg',
      category: 'rural',
      titleEn: 'Door-to-Door Household Livelihood Survey Across Streets',
      titleTe: 'గ్రామ వీధుల్లో ఇంటింటి సంక్షేమ సమగ్ర సర్వే',
      descEn: 'Meeting every family directly to compile genuine records of village potable water, drainage, and medical needs.',
      descTe: 'ప్రతి ఇంటికి వెళ్లి తాగునీరు, పారిశుధ్యం మరియు ఆరోగ్య సమస్యలను క్షేత్రస్థాయిలో గుర్తిస్తున్న బృందం.'
    },
    {
      id: 44,
      src: '/assets/images/real/founder-smt-vennela-doorstep.jpg',
      fallback: '/assets/images/real/founder-smt-vennela.jpg',
      category: 'rural',
      titleEn: 'Founder Smt. Vennela Listening to Village Mother at Doorstep',
      titleTe: 'ఇంటి గుమ్మం వద్ద గ్రామీణ తల్లి వినతులను ఆలకిస్తున్న వెన్నెలా గారు',
      descEn: 'Direct engagement with rural women to understand their challenges with ration supplies, child schooling, and health.',
      descTe: 'గ్రామీణ మహిళల కష్టాలను స్వయంగా వింటూ వారికి తగిన పరిష్కారాలను వివరిస్తున్న వెన్నెలా గారు.'
    },
    {
      id: 45,
      src: '/assets/images/real/founder-smt-vennela.jpg',
      fallback: '/assets/images/real/founder-smt-vennela-doorstep.jpg',
      category: 'rural',
      titleEn: 'Founder Smt. Vennela on Village Ground Survey',
      titleTe: 'గ్రామాల్లో క్షేత్రస్థాయి పరిశీలనలో శ్రీమతి వెన్నెలా గారు',
      descEn: 'Walking through rural hamlets to ensure no destitute citizen is left behind in development initiatives.',
      descTe: 'గ్రామాల్లోని మారుమూల వాడల్లో పర్యటిస్తూ నిరుపేదలకు తోడ్పాటు అందిస్తున్న వెన్నెలా గారు.'
    },
    {
      id: 46,
      src: '/assets/images/real/gudipadu-village-turquoise-house.jpg',
      fallback: '/assets/images/real/gudipadu-village-blue-house.jpg',
      category: 'rural',
      titleEn: 'Village Housing & Basic Infrastructure Survey in Gudipadu',
      titleTe: 'గుడిపాడులో గ్రామీణ గృహ మరియు మౌలిక వసతుల పరిశీలన',
      descEn: 'Inspecting village housing durability, sanitation access, and clean drinking water pipeline connectivity.',
      descTe: 'పల్లెల్లో ఇళ్ల పరిస్థితి, పారిశుధ్యం మరియు తాగునీటి సరఫరాను పరిశీలిస్తున్న బృందం.'
    },
    {
      id: 47,
      src: '/assets/images/real/gudipadu-village-street-survey.jpg',
      fallback: '/assets/images/real/gudipadu-village-pathway-survey.jpg',
      category: 'rural',
      titleEn: 'Street-by-Street Sanitation & Drainage Assessment',
      titleTe: 'గ్రామ వీధుల్లో పారిశుధ్యం & కాలువల పరిశీలన',
      descEn: 'Documenting village drainage conditions to advocate with Gram Panchayat for hygienic rural living.',
      descTe: 'గ్రామాల్లో దోమల నివారణ మరియు మురుగు కాలువల శుభ్రత కోసం స్థానిక అధికారుల దృష్టికి తీసుకెళ్లిన సర్వే.'
    },
    {
      id: 48,
      src: '/assets/images/real/gudipadu-village-doorstep-interview.jpg',
      fallback: '/assets/images/real/gudipadu-village-standing-survey.jpg',
      category: 'rural',
      titleEn: 'Resident Welfare Registration Outside Village Home',
      titleTe: 'ఇంటి బయట గ్రామస్తుల సంక్షేమ వివరాల నమోదు',
      descEn: 'Recording essential family data for government welfare scheme convergence and society emergency rations.',
      descTe: 'ప్రభుత్వ సంక్షేమ పథకాలు పొందేందుకు అర్హులైన నిరుపేదల దరఖాస్తులను నమోదు చేస్తున్న దృశ్యం.'
    },
    {
      id: 49,
      src: '/assets/images/real/gudipadu-village-standing-survey.jpg',
      fallback: '/assets/images/real/gudipadu-village-doorstep-interview.jpg',
      category: 'rural',
      titleEn: 'Direct Community Dialogue with Gudipadu Residents',
      titleTe: 'గుడిపాడు ప్రజలతో ప్రత్యక్ష ముఖాముఖి సంభాషణ',
      descEn: 'Meeting village youth and elders together to resolve community challenges through collective action.',
      descTe: 'గ్రామ సమస్యల పరిష్కారానికి ప్రజలతో కలిసి సమష్టిగా చర్చిస్తున్న దృశ్యం.'
    },
    {
      id: 50,
      src: '/assets/images/real/gudipadu-village-pathway-survey.jpg',
      fallback: '/assets/images/real/gudipadu-village-street-survey.jpg',
      category: 'rural',
      titleEn: 'Village Pathway & Approach Road Infrastructure Audit',
      titleTe: 'గ్రామ రవాణా మార్గాలు & కనెక్టివిటీ సర్వే',
      descEn: 'Assessing unpaved village lanes and proposing solar lighting installations in rural Gudipadu.',
      descTe: 'పల్లె దారుల్లో లైటింగ్ మరియు రోడ్డు సౌకర్యాల అవసరాన్ని గుర్తిస్తున్న బృందం.'
    },
    {
      id: 51,
      src: '/assets/images/real/gudipadu-village-community-consultation.jpg',
      fallback: '/assets/images/real/gudipadu-village-community-dialogue.jpg',
      category: 'rural',
      titleEn: 'Village Community Consultation & Welfare Session',
      titleTe: 'గ్రామస్తులతో సంక్షేమ సలహా సంప్రదింపుల సదస్సు',
      descEn: 'Engaging warmly with rural residents and community members to understand grassroots healthcare and welfare needs.',
      descTe: 'గ్రామస్తులతో కలిసి కూర్చొని తక్షణ వైద్య మరియు సంక్షేమ అవసరాలపై చర్చిస్తున్న దృశ్యం.'
    },
    {
      id: 52,
      src: '/assets/images/real/gudipadu-village-front-porch.jpg',
      fallback: '/assets/images/real/gudipadu-village-doorstep-elder.jpg',
      category: 'rural',
      titleEn: 'Front Porch Community Gathering in Gudipadu Village',
      titleTe: 'గుడిపాడు గ్రామంలో ఇంటి ముంగిట ప్రజలతో సమావేశం',
      descEn: 'Gathering feedback on society programs and planning the upcoming free eye camp and tailoring batch.',
      descTe: 'సంస్థ చేపట్టిన సేవా కార్యక్రమాలపై గ్రామస్తుల అభిప్రాయాలను తెలుసుకుంటూ భవిష్యత్ కార్యాచరణను రూపొందిస్తున్న దృశ్యం.'
    }
  ];

  const filteredItems =
    activeFilter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <SafeImage
            src="/assets/images/real/hero-kurnool-court-rally.jpg"
            fallback="/assets/images/logo/kurnool-court-rally.jpeg"
            alt="National Legal Services Day rally at Kurnool District Court"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>{t('gallery.tag')}</span>
          </div>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('gallery.title')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {isTelugu
              ? 'కర్నూలు జిల్లా కోర్టు న్యాయ సేవా అధికార సంస్థ (DLSA) ర్యాలీ, మాక్ష్ గ్లోబల్ ఫౌండేషన్ నాయకత్వ పురస్కారాలు, మరియు గుడిపాడు గ్రామంలోని సమగ్ర వాస్తవ సేవా చిత్రాలు.'
              : '100% verified grassroots action in Kurnool & Gudipadu (AP) — DLSA legal awareness rallies, Maksh Global Foundation leadership awards, and door-to-door welfare action.'}
          </p>

          {/* Verification Badge & Total Photo Counter */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-forest-900/90 border border-gold-400/40 text-gold-300 text-xs font-semibold shadow-lg">
              <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
              <span>
                {isTelugu
                  ? '100% అసలైన క్షేత్రస్థాయి చిత్రాలు (కర్నూలు & గుడిపాడు, ఆంధ్రప్రదేశ్)'
                  : '100% Authentic Ground Fieldwork Photographs (Kurnool & Gudipadu, AP)'}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-300 text-xs font-bold shadow-lg">
              <Award className="w-4 h-4 text-gold-400" />
              <span>{galleryItems.length} {isTelugu ? 'అసలైన ఫోటోలు ప్రదర్శించబడుతున్నాయి' : 'Authentic Field Photos'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10">
          {[
            { id: 'all', label: isTelugu ? `అన్నీ (${galleryItems.length})` : `All Photos (${galleryItems.length})` },
            { id: 'awards', label: isTelugu ? 'నాయకత్వ అవార్డులు (Awards)' : 'Awards & Honors' },
            { id: 'legal', label: isTelugu ? 'జిల్లా కోర్టు న్యాయ సేవలు (DLSA)' : 'Court Legal Aid (DLSA)' },
            { id: 'education', label: isTelugu ? 'పిల్లల విద్య (Education)' : 'Child Education' },
            { id: 'food', label: isTelugu ? 'అన్నదానం (Food Support)' : 'Food Support' },
            { id: 'elderly', label: isTelugu ? 'వృద్ధుల ఆదరణ (Elderly Care)' : 'Elderly Care' },
            { id: 'women', label: isTelugu ? 'మహిళా సాధికారత (Women Skills)' : 'Women Empowerment' },
            { id: 'rural', label: isTelugu ? 'గ్రామీణ వికాసం & సర్వే (Fieldwork)' : 'Rural Development' }
          ].map((filter) => {
            const count =
              filter.id === 'all'
                ? galleryItems.length
                : galleryItems.filter((i) => i.category === filter.id).length;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                type="button"
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeFilter === filter.id
                    ? 'bg-forest-800 text-gold-400 shadow-md border border-gold-400/40 scale-105'
                    : 'bg-white text-charcoal-700 hover:bg-forest-50 border border-forest-100 shadow-sm'
                }`}
              >
                <span>{filter.label}</span>
                {filter.id !== 'all' && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                    activeFilter === filter.id ? 'bg-gold-500 text-forest-950 font-bold' : 'bg-forest-100 text-forest-800'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Current Active Filter Counter Pill */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-charcoal-600 mb-6 px-1 border-b border-forest-100 pb-3">
          <span className="font-semibold text-forest-900">
            {isTelugu
              ? `ప్రదర్శిస్తున్న చిత్రాలు: ${filteredItems.length} ఫోటోలు`
              : `Displaying ${filteredItems.length} verified photographs`}
          </span>
          <span className="text-xs text-forest-700 bg-forest-50 px-2.5 py-1 rounded-full border border-forest-200">
            {isTelugu ? 'పూర్తి పరిమాణంలో వీక్షించేందుకు ఫోటోపై క్లిక్ చేయండి' : 'Click any photo to view full resolution'}
          </span>
        </div>

        {/* Responsive Photo Grid (Showing ALL Authentic Images) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className="group relative rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-2xl border border-forest-100 cursor-pointer aspect-[4/3] transition-all duration-300 hover:-translate-y-1"
            >
              <SafeImage
                src={item.src}
                fallback={item.fallback}
                alt={isTelugu ? item.titleTe : item.titleEn}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/35 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

              {/* Ground Fieldwork Location Pin */}
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900/90 text-gold-300 text-[10px] font-bold border border-gold-400/40 backdrop-blur-sm shadow-md">
                <MapPin className="w-3 h-3 text-gold-400 shrink-0" />
                <span>{isTelugu ? 'కర్నూలు & గుడిపాడు, AP' : 'Kurnool & Gudipadu, AP'}</span>
              </div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white z-10">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-gold-500/95 text-forest-950 text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    {item.category}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                  {isTelugu ? item.titleTe : item.titleEn}
                </h3>
                <p className="text-xs text-forest-200 mt-1 line-clamp-2">
                  {isTelugu ? item.descTe : item.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ========================================================
            VERIFIED GROUND VIDEO DOCUMENTATION SECTION
        ======================================================== */}
        <div className="mt-20 pt-12 border-t-2 border-forest-100">
          <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider">
              <Video className="w-3.5 h-3.5 text-forest-700" />
              <span>{isTelugu ? 'ప్రత్యక్ష క్షేత్ర వీడియో రికార్డు' : 'Verified Video Footage'}</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {isTelugu ? 'క్షేత్రస్థాయి ప్రజా చైతన్య ప్రత్యక్ష వీడియో' : 'Ground Fieldwork & Community March Video'}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-600">
              {isTelugu
                ? 'కర్నూలు జిల్లా కోర్టు న్యాయ సేవా అధికార సంస్థ ర్యాలీ మరియు గ్రామీణ ఆవాసాల్లోని ప్రత్యక్ష సేవలను రికార్డ్ చేసిన అధికారిక వీడియో.'
                : 'Direct authentic video documenting our community rally with judicial officials and ground fieldwork in Andhra Pradesh.'}
            </p>
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden bg-forest-950 border-4 border-white shadow-2xl">
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                controls
                preload="metadata"
                poster="/assets/images/real/hero-kurnool-court-rally.jpg"
                className="w-full h-full object-contain"
              >
                <source src="/assets/images/gallery/WhatsApp Video 2026-11-27 at 21.18.48.mp4" type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
            </div>
            <div className="p-4 sm:p-6 bg-forest-900 text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm sm:text-base text-gold-300">
                  {isTelugu ? 'జాతీయ న్యాయ సేవల దినోత్సవ ర్యాలీ & సమాజ చైతన్యం' : 'National Legal Services Day Awareness March'}
                </h4>
                <p className="text-xs text-cream-200 mt-0.5">
                  {isTelugu ? 'కర్నూలు జిల్లా కోర్టు భవనాలు, ఆంధ్రప్రదేశ్' : 'Kurnool District Court premises, Andhra Pradesh'}
                </p>
              </div>
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/10 text-gold-300 border border-gold-400/30">
                100% Genuine Mobile Video
              </span>
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {activeModalItem && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveModalItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-forest-950 rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/70 text-white hover:text-gold-400 transition-colors cursor-pointer"
                aria-label="Close image modal"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-black">
                <SafeImage
                  src={activeModalItem.src}
                  fallback={activeModalItem.fallback}
                  alt={isTelugu ? activeModalItem.titleTe : activeModalItem.titleEn}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="p-6 text-white bg-forest-900 border-t border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-gold-500 text-forest-950 text-xs font-bold uppercase">
                    {activeModalItem.category}
                  </span>
                  <span className="text-xs text-forest-300">•</span>
                  <span className="text-xs text-gold-300 font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Kurnool & Gudipadu, AP
                  </span>
                </div>
                <h3 className="text-xl font-bold font-display text-white">
                  {isTelugu ? activeModalItem.titleTe : activeModalItem.titleEn}
                </h3>
                <p className="text-sm text-forest-100 mt-2 leading-relaxed">
                  {isTelugu ? activeModalItem.descTe : activeModalItem.descEn}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* CTA to Contribute or Volunteer */}
        <div className="mt-20 bg-forest-900 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6">
          <h3 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'ఈ వాస్తవ సేవా ప్రయాణంలో మీరూ భాగస్వామ్యం అవ్వండి' : 'Support Our Verified Grassroots Mission'}
          </h3>
          <p className="text-sm sm:text-base text-forest-200 max-w-2xl mx-auto">
            {isTelugu
              ? 'ప్రతి విరాళం నేరుగా ఆంధ్రప్రదేశ్‌లోని నిరుపేద పిల్లల చదువుకు, అన్నదానానికి, వృద్ధులకు మరియు మహిళా సాధికారతకు ఉపయోగించబడుతుంది.'
              : 'Every contribution translates directly into meals for destitute elders, tailoring kits for rural women, and books for village students.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/donate"
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-lg transition-transform hover:scale-105"
            >
              {t('header.donate')}
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-cream-100 font-semibold text-sm border border-white/20 transition-colors inline-flex items-center gap-2"
            >
              <span>{t('hero.cta_volunteer')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
