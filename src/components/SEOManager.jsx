import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ROUTE_SEO = {
  '/': {
    titleEn: 'Vennela Rural & Urban Development Society, Adoni | NGO in Andhra Pradesh',
    titleTe: 'వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని | ఆంధ్రప్రదేశ్ ఎన్జీఓ',
    descEn: 'Vennela Rural & Urban Development Society, Adoni is a registered grassroots NGO in Andhra Pradesh, dedicated to child education, food relief, elderly care, women tailoring empowerment, and rural development.',
    descTe: 'వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని - ఆంధ్రప్రదేశ్‌లో బాలల విద్య, అన్నదానం, వృద్ధుల ఆశ్రయం, మహిళల కుట్టు శిక్షణ మరియు గ్రామీణ వికాసానికి అంకితమైన సేవా సంస్థ.'
  },
  '/about': {
    titleEn: 'About Us & Founder B. Elizabeth Rani, B.A. | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'మా గురించి & వ్యవస్థాపకురాలు బి. ఎలిజబెత్ రాణి, B.A. | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Learn about Founder B. Elizabeth Rani, B.A., the mission, values, and grassroots dedication of Vennela Rural & Urban Development Society in transforming Adoni and Andhra Pradesh.',
    descTe: 'వ్యవస్థాపకురాలు బి. ఎలిజబెత్ రాణి, B.A. గారి ప్రస్థానం, సేవా దృక్పథం మరియు వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని లక్ష్యాలు.'
  },
  '/programs': {
    titleEn: 'Our Programs & Initiatives | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'మా సేవా కార్యక్రమాలు | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Explore our 5 core pillars of community development: Child Education, Nutritious Food Relief, Elderly Care, Women Tailoring, and Rural Development.',
    descTe: 'బాలల విద్య, అన్నదానం, వృద్ధుల సంరక్షణ, మహిళా సాధికారత మరియు గ్రామీణ వికాస సేవా విభాగాలు.'
  },
  '/programs/child-education': {
    titleEn: 'Child Education Sponsorship | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'బాలల ఉచిత విద్యా సహాయం | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Sponsoring school kits, tuition, and quality education for underprivileged rural children across Adoni and Andhra Pradesh.',
    descTe: 'పేద విద్యార్థులకు పుస్తకాలు, యూనిఫారాలు, ఫీజులు మరియు నాణ్యమైన విద్యా తోడ్పాటు.'
  },
  '/programs/food-support': {
    titleEn: 'Nutritious Food Assistance | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'పౌష్టికాహార పంపిణీ & అన్నదానం | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Daily hunger relief and nutritious grocery kits for vulnerable families, daily-wage laborers, and rural communities.',
    descTe: 'పేదలకు, నిస్సహాయులకు నిరంతర అన్నదానం మరియు పౌష్టికాహార కిట్ల అందజేత.'
  },
  '/programs/elderly-care': {
    titleEn: 'Elderly Care & Shelter | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'వృద్ధుల సంరక్షణ & ఆశ్రయం | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Providing shelter, healthcare, companionship, and dignified living for abandoned and destitute elderly citizens.',
    descTe: 'నిరాశ్రయులైన వృద్ధులకు ప్రేమతో కూడిన ఆశ్రయం, పౌష్టికాహారం మరియు వైద్య సేవల సహాయం.'
  },
  '/programs/women-empowerment': {
    titleEn: 'Women Tailoring & Skill Empowerment | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'మహిళా కుట్టు శిక్షణ & సాధికారత | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Free professional sewing machine training and entrepreneurship support helping rural women become self-reliant breadwinners.',
    descTe: 'గ్రామీణ మహిళలకు ఉచిత కుట్టు మిషన్ శిక్షణ మరియు స్వయం ఉపాధి అవకాశాలు.'
  },
  '/programs/rural-development': {
    titleEn: 'Rural Development & Sanitation | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'గ్రామీణ అభివృద్ధి & తాగునీటి ప్రాజెక్టులు | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Clean water, village health camps, sanitation awareness, and infrastructure upliftment in interior villages.',
    descTe: 'గ్రామీణ ప్రాంతాల్లో స్వచ్ఛమైన తాగునీరు, ఉచిత వైద్య శిబిరాలు మరియు పారిశుద్ధ్య అభివృద్ధి.'
  },
  '/gallery': {
    titleEn: 'Field Action Photo Gallery | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'సేవా ఫోటో గ్యాలరీ | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'High-resolution field action photography showcasing ground activities, beneficiary smiles, and awards across Andhra Pradesh.',
    descTe: 'క్షేత్రస్థాయి సేవా కార్యక్రమాలు, ప్రభుత్వ అవార్డులు మరియు లబ్ధిదారుల నిజమైన ఫోటోల సంకలనం.'
  },
  '/contact': {
    titleEn: 'Contact Us | Vennela Rural & Urban Development Society, Adoni',
    titleTe: 'మమ్మల్ని సంప్రదించండి | వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని',
    descEn: 'Get in touch with Vennela Rural & Urban Development Society, Adoni for volunteering, collaboration, or community visits in Andhra Pradesh.',
    descTe: 'వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని కార్యాలయం చిరునామా, ఫోన్ నంబర్ మరియు సంప్రదింపు వివరాలు.'
  }
};

export default function SEOManager() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const isTelugu = (i18n.language || 'en').startsWith('te');

  useEffect(() => {
    const normalizedPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const isKnownRoute = Boolean(ROUTE_SEO[normalizedPath]);
    const pageSeo = ROUTE_SEO[normalizedPath] || ROUTE_SEO['/'];
    const title = isKnownRoute
      ? isTelugu
        ? pageSeo.titleTe
        : pageSeo.titleEn
      : 'Page Not Found | Vennela Rural & Urban Development Society, Adoni';
    const desc = isTelugu ? pageSeo.descTe : pageSeo.descEn;
    const canonicalUrl = `https://vennelasociety.com${normalizedPath === '/' ? '' : normalizedPath}`;

    const setMeta = (selector, attrName, attrValue, content) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Update Document Title & Meta Title
    document.title = title;
    setMeta('meta[name="title"]', 'name', 'title', title);

    // Update Robots Directive (prevent indexing soft-404 routes)
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      isKnownRoute
        ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        : 'noindex, follow'
    );

    // Update Meta Description
    setMeta('meta[name="description"]', 'name', 'description', desc);

    // Update Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', isKnownRoute ? canonicalUrl : 'https://vennelasociety.com/');
    }

    // Update Open Graph Tags
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', desc);

    // Update Twitter Card Tags
    setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
  }, [pathname, isTelugu]);

  return null;
}
