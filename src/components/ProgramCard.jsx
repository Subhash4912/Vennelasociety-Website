import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function ProgramCard({ program }) {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const currentLang = i18n.language === 'te' ? 'te' : 'en';

  const handleClick = () => {
    navigate(program.path);
  };

  return (
    <article
      onClick={handleClick}
      className="group relative rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer card-hover border border-forest-100"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      role="button"
      aria-label={t(program.titleKey, { lng: currentLang })}
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-forest-900/30 to-forest-900/90 z-10" />
        <img
          src={program.img?.startsWith('/') ? program.img : `/assets/images/programs/${program.img}.webp`}
          alt={t(program.titleKey, { lng: currentLang })}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
        <h3 className="text-2xl font-display font-bold text-white mb-2 leading-tight">
          {t(program.titleKey, { lng: currentLang })}
        </h3>
        <p className="text-forest-100 text-sm leading-relaxed line-clamp-2">
          {t(program.descKey, { lng: currentLang })}
        </p>
      </div>
    </article>
  );
}
