import { useTranslation } from 'react-i18next';
import ScrollRevealText from './ScrollRevealText';

export default function SectionHeader({ titleKey, subtitleKey, className }) {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language === 'te' ? 'te' : 'en';
  const isTelugu = currentLang === 'te';

  return (
    <div className={`text-center mb-12 ${className || ''}`}>
      <ScrollRevealText
        as="h2"
        mode="char"
        className={`text-3xl md:text-5xl font-bold text-charcoal-900 mb-4 leading-tight ${isTelugu ? 'font-telugu' : 'font-display'}`}
      >
        {t(titleKey, { lng: currentLang })}
      </ScrollRevealText>
      {subtitleKey && (
        <ScrollRevealText
          as="p"
          mode="word"
          className="text-lg text-charcoal-700 max-w-2xl mx-auto leading-relaxed"
          delay={0.15}
        >
          {t(subtitleKey, { lng: currentLang })}
        </ScrollRevealText>
      )}
    </div>
  );
}
