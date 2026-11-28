import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import {
  Heart,
  ArrowRight,
  BookOpen,
  Home as HomeIcon,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Compass,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  Award,
  Eye,
  X,
  Copy,
  Check,
  Utensils,
  GraduationCap,
  Phone
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

/**
 * Bulletproof image component with fallback support.
 * Guarantees zero broken images on screen even if network or path glitches.
 */
function SafeImage({ src, fallback, alt, className, loading = 'lazy' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={(e) => {
        if (fallback && !e.currentTarget.dataset.fallbackTried) {
          e.currentTarget.dataset.fallbackTried = 'true';
          e.currentTarget.src = fallback;
        }
      }}
    />
  );
}

// Official photographic slides from logo folder showcasing milestones, awards & legal rally
const heroSlides = [
  {
    id: 1,
    image: '/assets/images/logo/speaker-presentation.jpeg',
    fallback: '/assets/images/real/speaker-presentation.jpeg',
    badgeEn: 'Best Leadership Award Ceremony',
    badgeTe: 'ఉత్తమ నాయకత్వ పురస్కార ప్రదానం',
    titleEn: 'Honored with Best Leadership Award by Maksh Global Foundation',
    titleTe: 'మాక్ష్ గ్లోబల్ ఫౌండేషన్ ద్వారా ఉత్తమ నాయకత్వ పురస్కార సత్కారం',
    descEn: 'Recognized on stage for exceptional community service, women empowerment, and dedicated rural welfare across Andhra Pradesh.',
    descTe: 'ఆంధ్రప్రదేశ్‌లో మహిళా సాధికారత మరియు నిస్వార్థ గ్రామీణ సంక్షేమ సేవలకు గాను మాక్ష్ గ్లోబల్ ఫౌండేషన్ ప్రముఖుల చేతుల మీదుగా పురస్కారం.'
  },
  {
    id: 2,
    image: '/assets/images/logo/makshglobalfoundation.jpeg',
    fallback: '/assets/images/real/makshglobalfoundation.jpeg',
    badgeEn: 'South India Awards 2025',
    badgeTe: 'సౌత్ ఇండియా అవార్డ్స్ 2025',
    titleEn: 'Maksh Global Foundation South India Awards Presentation',
    titleTe: 'మాక్ష్ గ్లోబల్ ఫౌండేషన్ సౌత్ ఇండియా అవార్డ్స్ ప్రతిష్టాత్మక గౌరవం',
    descEn: 'Smt. Vennela receiving the prestigious Kamadhenu golden memento and official citation honoring humanitarian grassroots impact.',
    descTe: 'నిరుపేదల అభ్యున్నతికి చేసిన విశేష సేవలకు గాను కామధేను బంగారు జ్ఞాపికతో సత్కరించిన మాక్ష్ గ్లోబల్ ఫౌండేషన్.'
  },
  {
    id: 3,
    image: '/assets/images/logo/celebrities.jpeg',
    fallback: '/assets/images/real/celebrities.jpeg',
    badgeEn: 'South India Awards 2026 Gala',
    badgeTe: 'సౌత్ ఇండియా అవార్డ్స్ 2026 మహా వేదిక',
    titleEn: 'Honored on Stage by Dignitaries & Cultural Luminaries',
    titleTe: 'తెలుగు విశ్వవిద్యాలయం వేదికపై విశిష్ట ప్రముఖుల సమక్షంలో సన్మానం',
    descEn: 'Celebrated alongside distinguished social leaders and public figures at Potti Sreeramulu Telugu University auditorium.',
    descTe: 'పొట్టి శ్రీరాములు తెలుగు విశ్వవిద్యాలయం ఆడిటోరియంలో ప్రజా ప్రముఖులు, సామాజిక నాయకుల సమక్షంలో ఘన సత్కారం.'
  },
  {
    id: 4,
    image: '/assets/images/logo/kurnool-court-rally.jpeg',
    fallback: '/assets/images/real/hero-kurnool-court-rally.jpg',
    badgeEn: 'National Legal Services Day Rally',
    badgeTe: 'జిల్లా కోర్టు న్యాయ సేవా దినోత్సవ ర్యాలీ',
    titleEn: 'Joint Awareness March with Kurnool District Court & DLSA',
    titleTe: 'కర్నూలు జిల్లా కోర్టు మరియు జిల్లా న్యాయ సేవా అధికార సంస్థతో ర్యాలీ',
    descEn: 'Principal District Judge, judicial officers, advocates, and Vennela Society uniting for public legal rights and welfare access.',
    descTe: 'ప్రధాన జిల్లా న్యాయమూర్తి, న్యాయాధికారులు మరియు న్యాయవాదులతో కలిసి నిర్వహించిన చారిత్రక న్యాయ చైతన్య పాదయాత్ర.'
  },
  {
    id: 5,
    image: '/assets/images/logo/vennela-founder.jpeg',
    fallback: '/assets/images/real/vennela-founder.jpeg',
    badgeEn: 'Visionary Grassroots Leadership',
    badgeTe: 'సేవా తత్పరత & దార్శనికత',
    titleEn: 'Founder Smt. Vennela Addressing the Gathering',
    titleTe: 'వేదికపై ఆలోచింపజేసే సందేశాన్ని అందించిన శ్రీమతి వెన్నెలా గారు',
    descEn: 'Sharing our frontline mission to feed the hungry, educate vulnerable children, and uplift rural families in dignity.',
    descTe: 'ఆకలి తీర్చడం, నిరుపేద పిల్లలకు విద్యనందించడం, మహిళలకు స్వయం ఉపాధి కల్పించడమే తమ జీవిత లక్ష్యమని వెల్లడి.'
  }
];

export default function Home() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  // Hero slide state & horizontal sliding animation
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  // GSAP animation references
  const slidesRef = useRef([]);
  const slideTitleRef = useRef(null);
  const heroActionsRef = useRef(null);
  const progressBarRef = useRef(null);

  // First view: gently fade and move the main headline and primary action upward into place
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const targets = [slideTitleRef.current, heroActionsRef.current].filter(Boolean);
    if (targets.length > 0) {
      gsap.fromTo(
        targets,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, []);

  // Rotate background image automatically every 2 seconds
  useEffect(() => {
    if (isHeroHovered) return;
    const rotateTimer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 2000);
    return () => clearInterval(rotateTimer);
  }, [isHeroHovered]);

  // GSAP-driven transitions for award-winning mobile & desktop hero experience
  useEffect(() => {
    // 1. Fluid cinematic crossfade and subtle micro-scale for active slide
    slidesRef.current.forEach((slideEl, idx) => {
      if (!slideEl) return;
      if (idx === currentHeroSlide) {
        gsap.killTweensOf(slideEl);
        gsap.fromTo(
          slideEl,
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 0.85, ease: 'power2.out' }
        );
      } else {
        gsap.to(slideEl, { opacity: 0, duration: 0.55, ease: 'power2.inOut' });
      }
    });

    // 2. Kinetic title entrance reveal
    if (slideTitleRef.current) {
      gsap.fromTo(
        slideTitleRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    }

    // 3. GSAP 2-second luxury progress line countdown (inspired by top global NGO sites)
    if (progressBarRef.current) {
      gsap.killTweensOf(progressBarRef.current);
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 2, ease: 'none', transformOrigin: 'left center' }
      );
    }
  }, [currentHeroSlide]);

  const nextHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > 50) {
      nextHeroSlide();
    } else if (distance < -50) {
      prevHeroSlide();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Gallery filter state & lightbox modal
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  // UPI Copy feedback state
  const [copiedUpi, setCopiedUpi] = useState(false);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText('venneladevsociety@upi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  // 6 Core Program Cards with verified real field photographs
  const programCards = [
    {
      id: 'child-education',
      title: t('programs.child_education'),
      desc: t('programs.child_education_desc'),
      image: '/assets/images/real/program-child-education.jpg',
      fallback: '/assets/images/real/child-education-hero.jpg',
      badgeEn: 'Child Education & Learning',
      badgeTe: 'పిల్లల విద్యా వికాసం',
      link: '/programs/child-education',
      icon: GraduationCap
    },
    {
      id: 'food-support',
      title: t('programs.food_support'),
      desc: t('programs.food_support_desc'),
      image: '/assets/images/real/program-food-ration-support.jpg',
      fallback: '/assets/images/real/gudipadu-village-neem-tree-ration.jpg',
      badgeEn: 'Annadanam & Daily Meals',
      badgeTe: 'నిత్యాన్నదానం & ఆకలి నివారణ',
      link: '/programs/food-support',
      icon: Utensils
    },
    {
      id: 'elderly-care',
      title: t('programs.elderly_care'),
      desc: t('programs.elderly_care_desc'),
      image: '/assets/images/real/program-elderly-care.jpg',
      fallback: '/assets/images/real/gudipadu-village-elderly-charpoy.jpg',
      badgeEn: 'Old Age Home Sanctuary',
      badgeTe: 'వృద్ధాశ్రమ ఆదరణ',
      link: '/programs/elderly-care',
      icon: HomeIcon
    },
    {
      id: 'women-empowerment',
      title: t('programs.women_empowerment'),
      desc: t('programs.women_empowerment_desc'),
      image: '/assets/images/real/women-tailoring-training-center.jpg',
      fallback: '/assets/images/real/program-women-empowerment.jpg',
      badgeEn: 'Women Tailoring Academy',
      badgeTe: 'మహిళా కుట్టు శిక్షణ & ఉపాధి',
      link: '/programs/women-empowerment',
      icon: Sparkles
    },
    {
      id: 'rural-development',
      title: t('programs.rural_development'),
      desc: t('programs.rural_development_desc'),
      image: '/assets/images/real/rural-village-infrastructure.jpg',
      fallback: '/assets/images/real/gudipadu-village-turquoise-house.jpg',
      badgeEn: 'Clean Water & Village Uplift',
      badgeTe: 'శుద్ధ తాగునీరు & గ్రామీణ అభివృద్ధి',
      link: '/programs/rural-development',
      icon: Compass
    },
    {
      id: 'legal-awareness',
      title: isTelugu ? 'న్యాయ చైతన్య సదస్సులు & డీఎల్‌ఎస్‌ఏ ర్యాలీ' : 'Legal Rights & DLSA Court Rally',
      desc: isTelugu
        ? 'కర్నూలు జిల్లా కోర్టు మరియు జిల్లా న్యాయ సేవా అధికార సంస్థతో కలిసి ప్రజలకు ఉచిత న్యాయ అవగాహన మరియు హక్కుల చైతన్యం.'
        : 'Grassroots legal awareness marches and free legal aid outreach in partnership with Kurnool District Court & DLSA.',
      image: '/assets/images/real/hero-kurnool-court-rally.jpg',
      fallback: '/assets/images/real/kurnool-court-rally-banner.jpg',
      badgeEn: 'DLSA Legal Aid & Rights',
      badgeTe: 'న్యాయ చైతన్యం & ఉచిత న్యాయ సేవలు',
      link: '/gallery',
      icon: ShieldCheck
    }
  ];

  // Authentic Success Stories with verified photographs
  const successStories = [
    {
      id: 1,
      name: t('stories.story1_name'),
      role: t('stories.story1_role'),
      quote: t('stories.story1_quote'),
      image: '/assets/images/real/story-women-empowerment.jpg',
      fallback: '/assets/images/real/gudipadu-village-blue-house.jpg',
      tagEn: 'Livelihood Restored',
      tagTe: 'స్వయం ఉపాధి విజయం',
      location: 'Andhra Pradesh'
    },
    {
      id: 2,
      name: t('stories.story2_name'),
      role: t('stories.story2_role'),
      quote: t('stories.story2_quote'),
      image: '/assets/images/real/program-child-education.jpg',
      fallback: '/assets/images/real/child-education-hero.jpg',
      tagEn: 'Class Topper',
      tagTe: 'పాఠశాలలో అగ్రస్థానం',
      location: 'Andhra Pradesh'
    },
    {
      id: 3,
      name: t('stories.story3_name'),
      role: t('stories.story3_role'),
      quote: t('stories.story3_quote'),
      image: '/assets/images/real/story-elderly-pension.jpg',
      fallback: '/assets/images/real/gudipadu-village-elder-porch.jpg',
      tagEn: 'Dignity in Senior Years',
      tagTe: 'గౌరవప్రదమైన వృద్ధాప్యం',
      location: 'Andhra Pradesh'
    }
  ];

  // Authentic Gallery items backed by verified real field action & leadership awards
  const galleryItems = [
    {
      id: 1,
      src: '/assets/images/logo/makshglobalfoundation.jpeg',
      fallback: '/assets/images/real/makshglobalfoundation.jpeg',
      category: 'awards',
      titleEn: 'Maksh Global Foundation South India Awards Presentation',
      titleTe: 'మాక్ష్ గ్లోబల్ ఫౌండేషన్ సౌత్ ఇండియా అవార్డ్స్ ప్రదానం',
      descEn: 'Smt. Vennela receiving the Kamadhenu golden memento honoring dedicated humanitarian service in Andhra Pradesh.',
      descTe: 'ఆంధ్రప్రదేశ్‌లో నిరుపేదల అభ్యున్నతికి చేసిన విశేష సేవలకు గాను కామధేను బంగారు జ్ఞాపికతో సత్కారం.'
    },
    {
      id: 2,
      src: '/assets/images/real/hero-kurnool-court-rally.jpg',
      fallback: '/assets/images/real/kurnool-court-rally-banner.jpg',
      category: 'fieldwork',
      titleEn: 'DLSA Legal Services Day Rally — Kurnool District Court',
      titleTe: 'జిల్లా కోర్టు వద్ద న్యాయ సేవా దినోత్సవ ర్యాలీ, కర్నూలు',
      descEn: 'Official legal awareness procession organized with District Legal Services Authority (DLSA) Kurnool.',
      descTe: 'కర్నూలు జిల్లా న్యాయ సేవా అధికార సంస్థ ఆధ్వర్యంలో జిల్లా కోర్టు భవనాల వద్ద నిర్వహించిన న్యాయ అవగాహన ర్యాలీ.'
    },
    {
      id: 3,
      src: '/assets/images/real/program-women-empowerment.jpg',
      fallback: '/assets/images/real/gudipadu-village-four-women-leaders.jpg',
      category: 'women',
      titleEn: 'Women Self-Help Group Leadership Assembly',
      titleTe: 'మహిళా స్వయం సహాయక సంఘాల సమావేశం',
      descEn: 'Founder Smt. Vennela and village women leaders holding micro-enterprise and savings coordination meeting.',
      descTe: 'వెన్నెలా గారు మరియు గ్రామీణ మహిళా సంఘాల నాయకురాళ్ళు నిర్వహించిన పొదుపు సంఘాల సమీక్ష.'
    },
    {
      id: 4,
      src: '/assets/images/real/program-elderly-care.jpg',
      fallback: '/assets/images/real/gudipadu-village-elderly-charpoy.jpg',
      category: 'elderly',
      titleEn: 'Loving Senior Citizen Pension Assistance',
      titleTe: 'వృద్ధాప్య పింఛన్ & సంక్షేమ సహాయం',
      descEn: 'Smt. Vennela sitting with senior village grandmother on charpoy reviewing pension documentation.',
      descTe: 'వృద్ధురాలిని కలిసి ఆప్యాయంగా యోగక్షేమాలు తెలుసుకుంటూ ప్రభుత్వ పింఛన్ దరఖాస్తును నమోదు చేస్తున్న దృశ్యం.'
    },
    {
      id: 5,
      src: '/assets/images/real/gudipadu-village-stone-bench-study.jpg',
      fallback: '/assets/images/real/program-child-education.jpg',
      category: 'education',
      titleEn: 'Village Stone Bench Open Study Circle in Gudipadu',
      titleTe: 'గుడిపాడు గ్రామంలో రాతి బల్లపై పిల్లల అభ్యాసం',
      descEn: 'Rural students practicing handwriting and reading during community volunteer tutoring in Gudipadu village.',
      descTe: 'గ్రామ ప్రాంగణంలో రాతి బల్లపై కూర్చొని అక్షరాభ్యాసం మరియు చదువు నేర్చుకుంటున్న గ్రామీణ బాలలు.'
    },
    {
      id: 6,
      src: '/assets/images/real/program-food-ration-support.jpg',
      fallback: '/assets/images/real/gudipadu-village-neem-tree-ration.jpg',
      category: 'food',
      titleEn: 'Community Annadanam & Essential Ration Delivery',
      titleTe: 'నిరుపేదలకు నిత్యావసరాలు & అన్నదాన వితరణ',
      descEn: 'Delivering essential groceries and nutritious ration packages to destitute rural families.',
      descTe: 'ఆకలితో ఉన్న పేద కుటుంబాలకు మరియు వృద్ధులకు నిత్యావసర సరుకులు మరియు ఆహార పంపిణీ.'
    },
    {
      id: 7,
      src: '/assets/images/real/program-rural-development.jpg',
      fallback: '/assets/images/real/gudipadu-village-sewing-machine-house.jpg',
      category: 'rural',
      titleEn: 'Rural Livelihood & Village Infrastructure Survey',
      titleTe: 'గ్రామీణ జీవనోపాధి & మౌలిక వసతుల సర్వే',
      descEn: 'Direct household surveys in Gudipadu village assessing water, sanitation, and livelihood needs.',
      descTe: 'కర్నూలు జిల్లా గుడిపాడు గ్రామంలో ఇంటింటి మౌలిక సదుపాయాలు మరియు జీవనోపాధి సర్వే.'
    },
    {
      id: 8,
      src: '/assets/images/logo/speaker-presentation.jpeg',
      fallback: '/assets/images/real/speaker-presentation.jpeg',
      category: 'awards',
      titleEn: 'State Leadership Award & Keynote Address on Stage',
      titleTe: 'రాష్ట్ర స్థాయి ఉత్తమ నాయకత్వ పురస్కార ప్రదానం',
      descEn: 'Recognized on stage for exceptional community service, women empowerment, and rural development in AP.',
      descTe: 'ఆంధ్రప్రదేశ్‌లో మహిళా సాధికారత మరియు నిస్వార్థ గ్రామీణ సంక్షేమ సేవలకు గాను ప్రముఖుల చేతుల మీదుగా పురస్కారం.'
    },
    {
      id: 9,
      src: '/assets/images/real/story-aadhaar-verification.jpg',
      fallback: '/assets/images/real/founder-smt-vennela-doorstep.jpg',
      category: 'fieldwork',
      titleEn: 'Aadhaar & Beneficiary Identity Verification',
      titleTe: 'ఆధార్ & లబ్ధిదారుల గుర్తింపు పరిశీలన',
      descEn: 'On-site verification of beneficiary cards ensuring direct access to welfare entitlements.',
      descTe: 'గ్రామీణ పేదలకు ప్రభుత్వ సహాయం నేరుగా అందేలా ఆధార్ కార్డుల క్షేత్రస్థాయి ధృవీకరణ.'
    },
    {
      id: 10,
      src: '/assets/images/real/gudipadu-village-neem-tree-ration.jpg',
      fallback: '/assets/images/real/program-food-ration-support.jpg',
      category: 'food',
      titleEn: 'Village Ration Distribution Under Neem Tree',
      titleTe: 'వేపచెట్టు నీడన నిత్యావసరాల పంపిణీ',
      descEn: 'Delivering essential groceries and nutritious ration packages to destitute rural elders in Gudipadu.',
      descTe: 'గుడిపాడు గ్రామంలో వేపచెట్టు నీడన నిరుపేద వృద్ధురాలికి నిత్యావసర సరుకులు మరియు సహాయ పత్రాలు అందజేస్తున్న దృశ్యం.'
    },
    {
      id: 11,
      src: '/assets/images/real/gudipadu-village-sewing-machine-house.jpg',
      fallback: '/assets/images/real/program-women-empowerment.jpg',
      category: 'women',
      titleEn: 'Sewing Machine Micro-Livelihood Unit in Village Home',
      titleTe: 'గ్రామ నివాసంలో కుట్టుమిషన్ స్వయం ఉపాధి కేంద్రం',
      descEn: 'Inspecting operational sewing machine unit empowering a rural homemaker to generate daily independent income.',
      descTe: 'ఇంటి వద్దే కుట్టుమిషన్ ద్వారా బట్టలు కుడుతూ గౌరవప్రదమైన ఆదాయాన్ని సంపాదిస్తున్న గ్రామీణ మహిళ.'
    },
    {
      id: 12,
      src: '/assets/images/real/elderly-porch-survey.jpg',
      fallback: '/assets/images/real/program-elderly-care.jpg',
      category: 'elderly',
      titleEn: 'Doorstep Senior Welfare Listening Session',
      titleTe: 'ఇంటి గుమ్మం వద్ద వృద్ధుల సమస్యల వినతి',
      descEn: 'Smt. Vennela sitting on porch steps with village grandmother checking medical and social welfare needs.',
      descTe: 'గ్రామంలోని ఇంటి మెట్లపై కూర్చుని వృద్ధురాలి ఆరోగ్య మరియు పింఛన్ సమస్యలను నమోదు చేస్తున్న దృశ్యం.'
    }
  ];

  const filteredGallery =
    activeGalleryFilter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeGalleryFilter);

  return (
    <div className="bg-[#FAF8F5] text-charcoal-900 selection:bg-gold-500 selection:text-forest-950">
      {/* ========================================================
          A. FULL-SCREEN HERO SECTION: CINEMATIC 2-SECOND BACKGROUND ROTATION
          - Static foreground content (heading, motto, buttons stay firmly in place)
          - Background images rotate automatically every 2 seconds with smooth crossfade
          - Maximum image brightness & clarity with object-top (no faces cut)
      ======================================================== */}
      <section
        className="relative w-full h-[62vh] min-h-[440px] max-h-[600px] sm:h-[88vh] lg:h-[90vh] sm:min-h-[580px] sm:max-h-[920px] overflow-hidden bg-forest-950 text-white select-none"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Luxury Top Animated 2-Second Progress Bar (GSAP-driven like charity: water & UNICEF) */}
        <div className="absolute top-0 inset-x-0 h-1 bg-white/10 z-30 pointer-events-none">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-gold-400 via-amber-300 to-gold-500 w-full origin-left"
          />
        </div>

        {/* Rotating Background Images: GSAP Animated Crossfade & Full Mobile Image Presentation */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroSlides.map((slide, index) => {
            const isActive = index === currentHeroSlide;
            return (
              <div
                key={slide.id}
                ref={(el) => (slidesRef.current[index] = el)}
                className={`absolute inset-0 ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {/* Ambient blurred backdrop on mobile: radiant warm glow filling full screen with zero black bars */}
                <SafeImage
                  src={slide.image}
                  fallback={slide.fallback}
                  alt=""
                  aria-hidden="true"
                  className="sm:hidden absolute inset-0 w-full h-full object-cover blur-xl opacity-75 scale-105 pointer-events-none filter brightness-135 saturate-125"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />

                {/* Full Photograph: on mobile, object-contain object-center renders 100% of the image width so ALL people from left to right on stage/rally are completely visible with ZERO cropping */}
                <SafeImage
                  src={slide.image}
                  fallback={slide.fallback}
                  alt={isTelugu ? slide.titleTe : slide.titleEn}
                  className="relative z-10 w-full h-full object-contain object-center sm:object-cover sm:object-top filter brightness-[1.20] contrast-[1.05] saturate-[1.12] drop-shadow-2xl"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
            );
          })}

          {/* Ultra-gentle bottom scrim: keeps text 100% readable while letting 92%+ of photos shine with maximum brightness & clarity */}
          <div className="absolute inset-x-0 bottom-0 h-16 sm:h-28 bg-gradient-to-t from-black/45 via-black/10 to-transparent pointer-events-none z-10" />
        </div>

        {/* Glassmorphic Left & Right Navigation Arrows (Hidden on mobile to keep photos 100% full) */}
        <button
          onClick={prevHeroSlide}
          type="button"
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-forest-950/60 hover:bg-gold-500 text-white hover:text-forest-950 border border-white/20 hover:border-gold-400 backdrop-blur-md transition-all shadow-2xl items-center justify-center hover:scale-110 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" />
        </button>
        <button
          onClick={nextHeroSlide}
          type="button"
          aria-label="Next slide"
          className="hidden sm:flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-forest-950/60 hover:bg-gold-500 text-white hover:text-forest-950 border border-white/20 hover:border-gold-400 backdrop-blur-md transition-all shadow-2xl items-center justify-center hover:scale-110 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" />
        </button>

        {/* Static Foreground Content: Clean, lightweight & bottom-anchored */}
        <div className="relative z-20 max-w-3xl space-y-2 sm:space-y-3 h-full flex flex-col justify-end pb-8 sm:pb-14 lg:pb-16 px-4 sm:px-8 lg:px-16 pointer-events-auto">
          {/* Current Milestone Title (Clean, prominent & animated with GSAP) */}
          <h1
            ref={slideTitleRef}
            className="text-base sm:text-2xl lg:text-3xl font-extrabold text-white font-display leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] line-clamp-2"
          >
            {isTelugu ? heroSlides[currentHeroSlide].titleTe : heroSlides[currentHeroSlide].titleEn}
          </h1>

          {/* Short Description (Hidden on mobile hero overlay to maximize photo visibility) */}
          <p className="hidden sm:block text-xs sm:text-base text-cream-200/95 max-w-2xl leading-relaxed drop-shadow-md font-body line-clamp-2">
            {isTelugu ? heroSlides[currentHeroSlide].descTe : heroSlides[currentHeroSlide].descEn}
          </p>

          {/* Action Buttons: High-contrast, bright, tactile & sleek */}
          <div ref={heroActionsRef} className="flex items-center gap-2.5 sm:gap-3.5 pt-0.5 sm:pt-1">
            <Link
              to="/donate"
              className="btn-press inline-flex items-center gap-1.5 sm:gap-2 px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-400 text-forest-950 font-black text-xs sm:text-base shadow-xl shadow-amber-500/35 hover:scale-105 transition-all cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-forest-950 text-forest-950" />
              <span>{t('hero.cta_donate')}</span>
            </Link>

            <a
              href="#programs-section"
              className="btn-press inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-7 sm:py-3.5 rounded-full bg-white/30 hover:bg-white/45 text-white font-bold text-xs sm:text-base border border-white/60 backdrop-blur-md shadow-lg hover:scale-105 transition-all cursor-pointer"
            >
              <span>{t('hero.cta_explore')}</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
            </a>
          </div>
        </div>

        {/* Bottom-Right Slide Indicator Progress Bar (Desktop only) */}
        <div className="absolute bottom-8 right-6 sm:right-12 z-20 hidden sm:flex items-center gap-3 bg-forest-950/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-xl">
          <span className="text-xs font-mono font-bold text-gold-400">
            0{currentHeroSlide + 1}
          </span>
          <div className="flex items-center gap-1.5 mx-2">
            {heroSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentHeroSlide(idx)}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentHeroSlide
                    ? 'w-8 h-2 bg-gradient-to-r from-gold-400 to-amber-300 shadow-md shadow-gold-400/50'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-mono text-cream-200/80">
            0{heroSlides.length}
          </span>
        </div>

        {/* Mobile-Only Bottom Dots */}
        <div className="absolute bottom-3 inset-x-0 z-20 flex sm:hidden items-center justify-center gap-1.5">
          {heroSlides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentHeroSlide(idx)}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentHeroSlide
                  ? 'w-7 h-2 bg-gold-400 shadow'
                  : 'w-2 h-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ========================================================
          A2. LEADERSHIP RECOGNITION & IMPACT PILLARS STRIP (Directly Below Hero)
          - Keeps the mobile hero photograph 100% full, bright & visible
          - Radiant, bright & welcoming presentation showcasing core grassroots pillars
      ======================================================== */}
      <section className="bg-gradient-to-b from-[#FDFBF7] via-[#F8F5EE] to-[#F3EEE3] text-forest-950 border-y border-gold-300/60 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 shadow-sm">
        {/* Leadership Recognition & Mission Block */}
        <div className="max-w-4xl mx-auto text-center pb-5 mb-5 border-b border-gold-400/30 space-y-2.5">
          <h2 className={`text-xl sm:text-3xl font-extrabold text-forest-950 tracking-tight leading-snug ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {isTelugu ? 'ఆంధ్రప్రదేశ్ ప్రజల అభ్యున్నతి కోసం నిరంతర క్షేత్రస్థాయి సేవ • వెన్నెల సొసైటీ' : 'Dedicated Grassroots Service Across Andhra Pradesh • Vennela Society'}
          </h2>

          <p className="text-xs sm:text-sm text-charcoal-700 max-w-xl mx-auto leading-relaxed">
            {isTelugu ? heroSlides[currentHeroSlide].descTe : heroSlides[currentHeroSlide].descEn}
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm">
          <div className="flex items-center justify-center gap-2.5 p-3.5 rounded-2xl bg-white border border-gold-200/80 shadow-sm hover:shadow-md hover:border-gold-400 transition-all text-forest-950">
            <HomeIcon className="w-4 h-4 text-forest-700 shrink-0" />
            <span className="font-bold text-forest-950">{t('hero.badge_elderly')}</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 p-3.5 rounded-2xl bg-white border border-gold-200/80 shadow-sm hover:shadow-md hover:border-gold-400 transition-all text-forest-950">
            <Sparkles className="w-4 h-4 text-gold-600 shrink-0" />
            <span className="font-bold text-forest-950">{t('hero.badge_women')}</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 p-3.5 rounded-2xl bg-white border border-gold-200/80 shadow-sm hover:shadow-md hover:border-gold-400 transition-all text-forest-950">
            <BookOpen className="w-4 h-4 text-forest-700 shrink-0" />
            <span className="font-bold text-forest-950">{t('hero.badge_children')}</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 p-3.5 rounded-2xl bg-white border border-gold-200/80 shadow-sm hover:shadow-md hover:border-gold-400 transition-all text-forest-950">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-bold text-forest-950">{t('hero.badge_impact')}</span>
          </div>
        </div>
      </section>

      {/* ========================================================
          B. OUR CORE PROGRAMS (High Priority: Displayed First!)
          No JS opacity tricks that get stuck. Pure CSS, instantly visible & interactive.
      ======================================================== */}
      <section id="programs-section" className="py-20 lg:py-28 bg-[#F5F2EB] text-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3.5 py-1.5 rounded-full bg-forest-200 text-forest-800 text-xs font-bold uppercase tracking-wider">
              {t('programs.tag')}
            </span>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {t('programs.heading')}
            </h2>
            <p className="text-charcoal-700 text-base sm:text-lg">
              {t('programs.subtitle')}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programCards.map((prog) => {
              const IconComp = prog.icon;
              return (
                <div
                  key={prog.id}
                  className="card-press bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-forest-100 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 group"
                >
                  <div>
                    {/* Card Photographic Header */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-forest-950">
                      <SafeImage
                        src={prog.image}
                        fallback={prog.fallback}
                        alt={prog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[1.06] contrast-[1.02]"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-forest-900/90 text-gold-300 text-xs font-semibold backdrop-blur-sm border border-gold-400/20">
                        {isTelugu ? prog.badgeTe : prog.badgeEn}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-forest-100 text-forest-800 flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5 text-forest-800" />
                        </div>
                        <h3 className={`text-xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                          {prog.title}
                        </h3>
                      </div>

                      <p className="text-sm text-charcoal-700 leading-relaxed">
                        {prog.desc}
                      </p>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-6 sm:p-8 pt-0 flex items-center justify-between gap-3 border-t border-forest-50 mt-4">
                    <Link
                      to={prog.link}
                      className="btn-press inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 hover:text-gold-600 transition-colors"
                    >
                      <span>{t('programs.read_more')}</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <Link
                      to="/donate"
                      className="btn-press text-xs font-semibold px-3.5 py-1.5 rounded-full bg-gold-500/15 text-forest-950 hover:bg-gold-500 transition-colors"
                    >
                      {t('header.donate')}
                    </Link>
                  </div>
                </div>
              );
            })}
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="text-center mt-12">
            <Link
              to="/programs"
              className="btn-press inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <span>{isTelugu ? 'అన్ని కార్యక్రమాల సమగ్ర సమాచారం' : 'View Full Programs Overview'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          C. FOUNDER & FOUNDATION STORY
          Authentic photo of Founder Vennela, dedication & vision
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-[#FBF9F4] text-charcoal-900 border-y border-forest-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Founder Photograph Card */}
            <ScrollReveal className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Radiant Ambient Aura */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-gold-500 via-amber-400 to-forest-800 opacity-30 blur-2xl transform -rotate-1" />

                {/* Prestigious Gold-Framed Photo Container */}
                <div className="relative p-1.5 rounded-3xl bg-gradient-to-tr from-gold-500 via-amber-400 to-forest-800 shadow-2xl">
                  <div className="relative rounded-[22px] overflow-hidden bg-forest-950 aspect-[4/5]">
                    <SafeImage
                      src="/assets/images/logo/vennela-founder.jpeg"
                      fallback="/assets/images/real/vennela-founder.jpeg"
                      alt="Smt. Vennela, Founder of Vennela Rural & Urban Development Society, Adoni & Best Leadership Awardee"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 filter brightness-[1.10] contrast-[1.03]"
                      loading="lazy"
                    />

                    {/* Top Floating Award Badge */}
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-950/90 border border-gold-400/80 text-gold-300 shadow-xl backdrop-blur-md">
                      <Award className="w-4 h-4 text-gold-400" />
                      <span className="text-[11px] font-bold uppercase tracking-wider">
                        {isTelugu ? 'ఉత్తమ నాయకత్వ పురస్కారం' : 'Best Leadership Award'}
                      </span>
                    </div>

                    {/* Gradient Overlay for Crisp Text Readability: gentle and low */}
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/15 to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                      <span className="inline-block px-3 py-1 rounded-full bg-gold-500 text-forest-950 text-xs font-extrabold uppercase tracking-wide mb-2 shadow-md">
                        {t('founder.role')}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold font-display text-white drop-shadow-md">
                        {isTelugu ? 'శ్రీమతి వెన్నెలా' : 'Smt. Vennela'}
                      </h3>
                      <p className="text-xs sm:text-sm text-gold-200 mt-1 font-medium">
                        {isTelugu ? 'వ్యవస్థాపకురాలు & సామాజిక నాయకురాలు • ఆంధ్రప్రదేశ్' : 'Founder & Grassroots Social Leader • Andhra Pradesh'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Experience & Honors Badge */}
                <div className="absolute -bottom-6 -right-3 sm:-right-5 z-20 bg-forest-950 text-white p-4 sm:p-5 rounded-3xl shadow-2xl border-2 border-gold-400 max-w-[220px]">
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="w-4 h-4 text-gold-400 shrink-0" />
                    <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                      {isTelugu ? 'గౌరవ సత్కారం' : 'Honored Leader'}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-cream-100 leading-snug">
                    {isTelugu ? 'సౌత్ ఇండియా అవార్డ్స్ & మాక్ష్ గ్లోబల్ ఫౌండేషన్ ద్వారా గుర్తింపు' : 'South India Awards & Maksh Global Foundation Honoree'}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Founder Biography & Mission */}
            <ScrollReveal delay={0.1} className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-100 text-forest-800 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-forest-700" />
                  <span>{t('founder.tag')}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 border border-gold-400/50 text-gold-800 text-xs font-bold shadow-sm">
                  <Award className="w-3.5 h-3.5 text-gold-600" />
                  <span>{isTelugu ? 'రాష్ట్ర స్థాయి నాయకత్వ పురస్కార గ్రహీత' : 'State Leadership Awardee'}</span>
                </div>
              </div>

              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-tight ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                {t('founder.title')}
              </h2>

              <p className="text-base sm:text-lg text-charcoal-800 leading-relaxed">
                {t('founder.bio_p1')}
              </p>

              <p className="text-base text-charcoal-700 leading-relaxed">
                {t('founder.bio_p2')}
              </p>

              {/* Founder Personal Quote Box */}
              <div className="relative p-6 sm:p-8 rounded-2xl bg-white border-l-4 border-gold-500 shadow-md">
                <p className={`text-base sm:text-lg italic text-forest-900 leading-relaxed ${isTelugu ? 'font-telugu' : 'font-display'}`}>
                  {t('founder.quote')}
                </p>
                <p className="mt-3 text-sm font-bold text-gold-600">
                  {t('founder.quote_author')}
                </p>
              </div>

              {/* Three Commitment Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-forest-100 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0" />
                  <span className="text-xs font-semibold text-charcoal-800">
                    {t('founder.highlights.community')}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-forest-100 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0" />
                  <span className="text-xs font-semibold text-charcoal-800">
                    {t('founder.highlights.transparency')}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-forest-100 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0" />
                  <span className="text-xs font-semibold text-charcoal-800">
                    {t('founder.highlights.dedication')}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="btn-press inline-flex items-center gap-2 text-forest-800 font-bold hover:text-gold-600 transition-colors group text-sm"
                >
                  <span>{isTelugu ? 'మా పూర్తి ప్రస్థానం గురించి చదవండి' : 'Read Our Full Foundation Story'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          D. VERIFIED GROUND IMPACT NUMBERS
      ======================================================== */}
      <section className="py-16 lg:py-24 bg-forest-950 text-white border-y border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">
              {t('impact.tag')}
            </span>
            <h2 className={`text-2xl sm:text-4xl font-bold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {t('impact.heading')}
            </h2>
            <p className="text-sm text-forest-200">
              {t('impact.subtitle')}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="card-press bg-forest-900/80 p-8 rounded-3xl border border-white/10 text-center space-y-2 shadow-xl hover:border-gold-500/40 transition-colors">
              <p className="text-4xl sm:text-5xl font-extrabold text-gold-400 font-display">
                {t('impact.stat1_value')}
              </p>
              <h3 className="text-base font-bold text-cream-100">
                {t('impact.stat1_label')}
              </h3>
              <p className="text-xs text-forest-200">
                {t('impact.stat1_desc')}
              </p>
            </div>

            <div className="card-press bg-forest-900/80 p-8 rounded-3xl border border-white/10 text-center space-y-2 shadow-xl hover:border-gold-500/40 transition-colors">
              <p className="text-4xl sm:text-5xl font-extrabold text-gold-400 font-display">
                {t('impact.stat2_value')}
              </p>
              <h3 className="text-base font-bold text-cream-100">
                {t('impact.stat2_label')}
              </h3>
              <p className="text-xs text-forest-200">
                {t('impact.stat2_desc')}
              </p>
            </div>

            <div className="card-press bg-forest-900/80 p-8 rounded-3xl border border-white/10 text-center space-y-2 shadow-xl hover:border-gold-500/40 transition-colors">
              <p className="text-4xl sm:text-5xl font-extrabold text-gold-400 font-display">
                {t('impact.stat3_value')}
              </p>
              <h3 className="text-base font-bold text-cream-100">
                {t('impact.stat3_label')}
              </h3>
              <p className="text-xs text-forest-200">
                {t('impact.stat3_desc')}
              </p>
            </div>

            <div className="card-press bg-forest-900/80 p-8 rounded-3xl border border-white/10 text-center space-y-2 shadow-xl hover:border-gold-500/40 transition-colors">
              <p className="text-4xl sm:text-5xl font-extrabold text-gold-400 font-display">
                {t('impact.stat4_value')}
              </p>
              <h3 className="text-base font-bold text-cream-100">
                {t('impact.stat4_label')}
              </h3>
              <p className="text-xs text-forest-200">
                {t('impact.stat4_desc')}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================
          E. SUCCESS STORIES WITH AUTHENTIC PORTRAITS
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-white text-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3.5 py-1.5 rounded-full bg-gold-100 text-gold-800 text-xs font-bold uppercase tracking-wider">
              {t('stories.tag')}
            </span>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {t('stories.title')}
            </h2>
            <p className="text-charcoal-700 text-base sm:text-lg">
              {t('stories.subtitle')}
            </p>
            <p className="text-xs text-charcoal-500 italic">
              {t('stories.consent_note')}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story) => (
              <div
                key={story.id}
                className="card-press p-8 rounded-3xl bg-[#FAF8F5] border border-forest-100 shadow-md flex flex-col justify-between space-y-6 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Real Portrait Avatar */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-gold-400 shadow-md shrink-0 bg-forest-900">
                      <SafeImage
                        src={story.image}
                        fallback={story.fallback}
                        alt={story.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-forest-950 leading-tight">
                        {story.name}
                      </h3>
                      <p className="text-xs font-semibold text-gold-600 mt-0.5">
                        {story.role}
                      </p>
                    </div>
                  </div>

                  <p className={`text-sm text-charcoal-700 leading-relaxed italic ${isTelugu ? 'font-telugu' : 'font-body'}`}>
                    {story.quote}
                  </p>
                </div>

                <div className="pt-3 border-t border-forest-100 flex items-center justify-between text-xs text-forest-800 font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-forest-100 text-forest-900 font-medium">
                    {isTelugu ? story.tagTe : story.tagEn}
                  </span>
                  <span>{story.location}</span>
                </div>
              </div>
            ))}
          </ScrollReveal>

          <div className="text-center mt-12">
            <Link
              to="/success-stories"
              className="btn-press inline-flex items-center gap-2 text-forest-800 font-bold hover:text-gold-600 transition-colors group text-sm"
            >
              <span>{isTelugu ? 'అన్ని విజయ గాథలు చదవండి' : 'Read More Beneficiary Stories'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          F. AUTHENTIC PHOTO GALLERY WITH LIGHTBOX & FILTERS
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F2EB] text-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="px-3.5 py-1.5 rounded-full bg-forest-200 text-forest-800 text-xs font-bold uppercase tracking-wider">
              {t('gallery.tag')}
            </span>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
              {t('gallery.title')}
            </h2>
            <p className="text-charcoal-700 text-base sm:text-lg">
              {t('gallery.subtitle')}
            </p>
          </ScrollReveal>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
            {[
              { id: 'all', label: t('gallery.filters.all') },
              { id: 'awards', label: isTelugu ? 'నాయకత్వ అవార్డులు (Awards)' : 'Awards & Honors' },
              { id: 'fieldwork', label: isTelugu ? 'వాస్తవ గ్రౌండ్ సేవలు (AP)' : 'Real Field Action (AP)' },
              { id: 'education', label: t('gallery.filters.education') },
              { id: 'women', label: t('gallery.filters.women') },
              { id: 'elderly', label: t('gallery.filters.elderly') },
              { id: 'food', label: t('gallery.filters.food') },
              { id: 'rural', label: t('gallery.filters.rural') },
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveGalleryFilter(filter.id)}
                type="button"
                className={`btn-press px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${activeGalleryFilter === filter.id
                  ? 'bg-forest-800 text-gold-400 shadow-md scale-105'
                  : 'bg-white text-charcoal-700 hover:bg-forest-50 border border-forest-100'
                  }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Responsive Gallery Grid */}
          <ScrollReveal delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="card-press group relative rounded-3xl overflow-hidden bg-white shadow-md border border-forest-100 cursor-pointer aspect-[4/3] hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
              >
                <SafeImage
                  src={item.src}
                  fallback={item.fallback}
                  alt={isTelugu ? item.titleTe : item.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[1.08] contrast-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-forest-950/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-gold-500/80 text-forest-950 text-[10px] font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <Eye className="w-4 h-4 text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="text-lg font-bold text-white leading-tight">
                    {isTelugu ? item.titleTe : item.titleEn}
                  </h4>
                  <p className="text-xs text-forest-200 mt-1 line-clamp-1">
                    {isTelugu ? item.descTe : item.descEn}
                  </p>
                </div>
              </div>
            ))}
          </ScrollReveal>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="btn-press inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <span>{isTelugu ? 'పూర్తి గ్యాలరీని వీక్షించండి' : 'View Full Image Gallery'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-forest-950 rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-white hover:text-gold-400 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-black">
              <SafeImage
                src={selectedImage.src}
                fallback={selectedImage.fallback}
                alt={isTelugu ? selectedImage.titleTe : selectedImage.titleEn}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="p-6 text-white bg-forest-900">
              <h3 className="text-xl font-bold text-gold-400">
                {isTelugu ? selectedImage.titleTe : selectedImage.titleEn}
              </h3>
              <p className="text-sm text-forest-200 mt-1">
                {isTelugu ? selectedImage.descTe : selectedImage.descEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          G. DONATION & TRANSPARENCY CTA SECTION WITH INSTANT UPI
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 text-white relative">
        <ScrollReveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 text-gold-300 text-xs sm:text-sm font-semibold tracking-wide border border-gold-400/30">
            <Heart className="w-4 h-4 fill-gold-400 text-gold-400" />
            <span>{isTelugu ? 'మీ సహకారం ఎంతో అమూల్యం' : 'Every Rupee Feeds Hope'}</span>
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gold-400 font-telugu leading-tight">
              {`"${t('donate_cta.heading_telugu')}"`}
            </h2>
            <h3 className="text-2xl sm:text-4xl font-bold text-cream-100 font-display">
              {t('donate_cta.heading_english')}
            </h3>
          </div>

          <p className="text-base sm:text-xl text-forest-200 max-w-2xl mx-auto leading-relaxed">
            {t('donate_cta.desc')}
          </p>

          {/* Quick Support Tiers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-2 text-xs font-semibold text-cream-100">
            <div className="card-press p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm hover:border-gold-400/40 transition-colors">
              <p className="text-gold-400 font-bold text-base mb-1">₹500</p>
              <p>{t('donate_cta.tier1')}</p>
            </div>
            <div className="card-press p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm hover:border-gold-400/40 transition-colors">
              <p className="text-gold-400 font-bold text-base mb-1">₹1,200</p>
              <p>{t('donate_cta.tier2')}</p>
            </div>
            <div className="card-press p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm hover:border-gold-400/40 transition-colors">
              <p className="text-gold-400 font-bold text-base mb-1">₹2,500</p>
              <p>{t('donate_cta.tier3')}</p>
            </div>
            <div className="card-press p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm hover:border-gold-400/40 transition-colors">
              <p className="text-gold-400 font-bold text-base mb-1">₹5,000</p>
              <p>{t('donate_cta.tier4')}</p>
            </div>
          </div>

          {/* Direct UPI ID Box with One-Click Copy */}
          <div className="max-w-md mx-auto p-4 rounded-2xl bg-forest-950/90 border border-gold-400/40 flex items-center justify-between gap-3 shadow-2xl">
            <div className="text-left">
              <p className="text-[11px] uppercase tracking-wider text-gold-400 font-bold">
                {isTelugu ? 'అధికారిక UPI ఐడీ' : 'Official Society UPI ID'}
              </p>
              <p className="text-sm sm:text-base font-mono font-semibold text-white">
                venneladevsociety@upi
              </p>
            </div>
            <button
              onClick={handleCopyUpi}
              type="button"
              className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-xs transition-colors shrink-0 cursor-pointer"
            >
              {copiedUpi ? (
                <>
                  <Check className="w-3.5 h-3.5 text-forest-950" />
                  <span>{isTelugu ? 'కాపీ చేయబడింది' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isTelugu ? 'కాపీ' : 'Copy UPI'}</span>
                </>
              )}
            </button>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4">
            <Link
              to="/donate"
              className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-950 font-bold text-lg shadow-2xl shadow-gold-500/30 hover:scale-105 transition-all cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-forest-950 text-forest-950" />
              <span>{t('donate_cta.btn_donate')}</span>
            </Link>

            <a
              href="https://wa.me/919703644225?text=Hello%20Vennela%20Development%20Society,%20I%20would%20like%20to%20contribute%20towards%20your%20programs."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-cream-100 font-semibold text-base border border-white/20 transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-emerald-400" />
              <span>{t('donate_cta.btn_whatsapp')}</span>
            </a>

            <Link
              to="/contact"
              className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 hover:bg-white/15 text-cream-200 font-semibold text-base border border-white/15 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span>{t('header.contact')}</span>
            </Link>
          </div>

          {/* Trust Footnote */}
          <p className="text-xs text-forest-300/80 pt-4">
            {isTelugu
              ? 'ఆంధ్రప్రదేశ్ సొసైటీల రిజిస్ట్రేషన్ చట్టం, 2001 ప్రకారం నమోదు చేయబడింది. 100% పారదర్శకమైన గ్రామీణ సేవ.'
              : 'Registered under Andhra Pradesh Societies Registration Act, 2001. 100% transparent grassroots welfare.'}
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
