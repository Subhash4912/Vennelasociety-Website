import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BookOpen,
  Utensils,
  Home,
  Sparkles,
  Trees,
  Star,
  Compass
} from 'lucide-react';

export default function ProgramSubNav() {
  const { i18n } = useTranslation();
  const isTelugu = i18n.language === 'te';

  const links = [
    {
      to: '/programs',
      label: isTelugu ? 'అన్ని విభాగాలు' : 'All Programs',
      icon: Compass,
      end: true
    },
    {
      to: '/programs/child-education',
      label: isTelugu ? 'పిల్లల విద్య' : 'Child Education',
      icon: BookOpen
    },
    {
      to: '/programs/food-support',
      label: isTelugu ? 'అన్నదానం' : 'Food Support',
      icon: Utensils
    },
    {
      to: '/programs/elderly-care',
      label: isTelugu ? 'వృద్ధాశ్రమం' : 'Elderly Care',
      icon: Home
    },
    {
      to: '/programs/women-empowerment',
      label: isTelugu ? 'మహిళా సాధికారత' : 'Women Tailoring',
      icon: Sparkles
    },
    {
      to: '/programs/rural-development',
      label: isTelugu ? 'గ్రామీణ వికాసం' : 'Rural Development',
      icon: Trees
    },
    {
      to: '/success-stories',
      label: isTelugu ? 'విజయ గాథలు' : 'Success Stories',
      icon: Star
    }
  ];

  return (
    <div className="bg-[#0c3624] text-white border-b border-emerald-800/80 sticky top-[72px] sm:top-[80px] z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold whitespace-nowrap min-w-max">
          <span className="hidden sm:inline-flex items-center gap-1 text-gold-400 font-bold uppercase text-[11px] tracking-wider pr-1">
            <Compass className="w-3.5 h-3.5" />
            <span>{isTelugu ? 'విభాగాలు:' : 'Programs:'}</span>
          </span>

          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all text-xs font-medium ${
                    isActive
                      ? 'bg-gradient-to-r from-[#f5be38] to-[#e5a93c] text-[#0c3624] font-black shadow-sm'
                      : 'bg-white/10 hover:bg-white/20 text-cream-100 hover:text-white border border-white/10'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
}
