import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home } from 'lucide-react';

export default function NotFound() {
  const { i18n } = useTranslation();
  const isTelugu = i18n.language === 'te';

  return (
    <div className="min-h-[85vh] flex items-center justify-center pt-36 sm:pt-40 pb-16 px-4 bg-cream-100 text-charcoal-900">
      <div className="max-w-md w-full bg-white p-8 sm:p-12 rounded-3xl border border-forest-100 shadow-xl text-center space-y-6">
        <span className="text-6xl font-extrabold text-gold-500 font-display">404</span>
        <h1 className="text-2xl sm:text-3xl font-bold text-forest-950 font-display">
          {isTelugu ? 'పేజీ కనుగొనబడలేదు' : 'Page Not Found'}
        </h1>
        <p className="text-sm text-charcoal-600 leading-relaxed">
          {isTelugu
            ? 'మీరు వెతుకుతున్న పేజీ తరలించబడింది లేదా తొలగించబడింది.'
            : 'The page you are looking for might have been removed or is temporarily unavailable.'}
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>{isTelugu ? 'హోమ్ పేజీకి వెళ్లండి' : 'Return to Home'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
