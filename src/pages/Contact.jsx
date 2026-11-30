import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function Contact() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  const [activeTab, setActiveTab] = useState('message'); // 'message' or 'volunteer'

  // Contact form state
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  // Volunteer form state
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'teaching',
    availability: 'weekends',
    experience: ''
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setContactSubmitted(false);
    }, 4000);
  };

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    setVolunteerSubmitted(true);
    setTimeout(() => {
      setVolunteerForm({ name: '', email: '', phone: '', interest: 'teaching', availability: 'weekends', experience: '' });
      setVolunteerSubmitted(false);
    }, 4000);
  };

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/assets/images/real/subpage-hero-court-arch.jpg"
            alt="Contact and Volunteer with Vennela Rural & Urban Development Society, Adoni"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'సంప్రదించండి & వాలంటీర్' : 'Connect & Support'}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('contact_page.title')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {t('contact_page.subtitle')}
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Contact Details & Visiting Hours */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-forest-100 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-forest-100">
                <h2 className="text-2xl font-bold text-forest-950 font-display">
                  {t('contact_page.contact_info_title')}
                </h2>
                <span className="text-xs font-bold text-forest-900 bg-gold-400/20 px-3 py-1 rounded-full border border-gold-400/40">
                  {isTelugu ? 'వ్యవస్థాపకురాలు: బి. ఎలిజబెత్ రాణి, B.A.' : 'Founder: B. Elizabeth Rani, B.A.'}
                </span>
              </div>

              <div className="space-y-4 text-sm text-charcoal-700">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-forest-50/70 border border-forest-100">
                  <MapPin className="w-5 h-5 text-forest-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-forest-950 block text-xs uppercase tracking-wider">
                      {t('contact_page.address_label')}
                    </span>
                    <span className="leading-relaxed mt-0.5 block font-medium">
                      {t('contact_page.address_value')}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-forest-50/70 border border-forest-100">
                  <Phone className="w-5 h-5 text-forest-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-forest-950 block text-xs uppercase tracking-wider">
                      {t('contact_page.phone_label')}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-0.5">
                      <a href="tel:+919703644225" className="text-forest-900 font-bold hover:text-gold-600 transition-colors">
                        +91 97036 44225
                      </a>
                      <span className="text-gray-400 font-normal">/</span>
                      <a href="tel:+916305290228" className="text-forest-900 font-bold hover:text-gold-600 transition-colors">
                        +91 63052 90228
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-forest-50/70 border border-forest-100">
                  <Mail className="w-5 h-5 text-forest-800 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-forest-950 block text-xs uppercase tracking-wider">
                      {t('contact_page.email_label')}
                    </span>
                    <a href="mailto:1979.rani@gmail.com" className="text-forest-900 font-semibold hover:text-gold-600 transition-colors">
                      {t('contact_page.email_value')}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-emerald-950 block text-xs uppercase tracking-wider">
                      {t('contact_page.whatsapp_label')}
                    </span>
                    <a
                      href="https://wa.me/919703644225?text=Hello%20Vennela%20Development%20Society,%20I%20would%20like%20to%20connect%20with%20your%20team."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-900 font-semibold hover:underline"
                    >
                      +91 97036 44225 (Click to Chat)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-cream-50 border border-forest-100 text-xs text-charcoal-600">
                  <Clock className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                  <span>{t('contact_page.visiting_hours')}</span>
                </div>
              </div>
            </div>

            {/* Volunteer Team Photo Card */}
            <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-forest-100 bg-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/assets/images/real/volunteer-community-survey.jpg"
                  alt="Vennela Rural & Urban Development Society, Adoni dedicated volunteers in community action"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-5">
                  <p className="text-white text-xs sm:text-sm font-medium">
                    {isTelugu ? 'మా వాలంటీర్లతో కలిసి సమాజ సేవలో భాగస్వామ్యం అవ్వండి' : 'Join our grassroots volunteer team serving rural Andhra Pradesh'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Card */}
            <div className="bg-forest-900 text-white p-8 rounded-3xl border border-white/10 shadow-lg space-y-4">
              <h3 className="text-xl font-bold font-display text-cream-100">
                {isTelugu ? 'క్షేత్రస్థాయి సందర్శన' : 'Visit Our Centers in Andhra Pradesh'}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200 leading-relaxed">
                {isTelugu
                  ? 'మా వృద్ధాశ్రమాన్ని లేదా కుట్టు శిక్షణా కేంద్రాన్ని స్వయంగా సందర్శించాలనుకుంటే, దయచేసి ఒక రోజు ముందుగా మా హెల్ప్‌లైన్‌కు తెలియజేయండి.'
                  : 'Visitors are welcomed with prior appointment to maintain the peaceful routine of our Old Age Home residents and children\'s study hours.'}
              </p>
              <a
                href="https://wa.me/919703644225?text=Hello%20Vennela%20Society,%20I%20would%20like%20to%20visit%20your%20center."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isTelugu ? 'సందర్శన కొరకు వాట్సాప్ చేయండి' : 'Coordinate Visit on WhatsApp'}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Tabs for Message & Volunteer Forms */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-12 rounded-3xl border border-forest-100 shadow-xl space-y-8">
              {/* Tab Switcher */}
              <div className="flex rounded-2xl bg-cream-100 p-1.5 border border-forest-100">
                <button
                  type="button"
                  onClick={() => setActiveTab('message')}
                  className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'message'
                      ? 'bg-forest-800 text-white shadow-md'
                      : 'text-charcoal-700 hover:text-forest-900'
                  }`}
                >
                  {t('contact_page.form_title')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('volunteer')}
                  className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'volunteer'
                      ? 'bg-forest-800 text-white shadow-md'
                      : 'text-charcoal-700 hover:text-forest-900'
                  }`}
                >
                  {t('contact_page.volunteer_title')}
                </button>
              </div>

              {/* Tab 1: General Message Form */}
              {activeTab === 'message' && (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {contactSubmitted && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>{t('contact_page.form_success')}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.form_name')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        placeholder={isTelugu ? 'ఉదా. రమేష్ కుమార్' : 'e.g. Ramesh Kumar'}
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.form_email')} *
                      </label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        placeholder="yourname@gmail.com"
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.form_phone')}
                      </label>
                      <input
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.form_subject')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, subject: e.target.value })
                        }
                        placeholder={isTelugu ? 'సహాయం / విచారణ' : 'Volunteering / Old Age Home visit'}
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-charcoal-700">
                      {t('contact_page.form_message')} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      placeholder={isTelugu ? 'మీ సందేశాన్ని ఇక్కడ రాయండి...' : 'Please write your message here...'}
                      className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-forest-800 hover:bg-forest-900 text-white font-bold text-sm shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t('contact_page.form_submit')}</span>
                  </button>
                </form>
              )}

              {/* Tab 2: Volunteer Registration Form */}
              {activeTab === 'volunteer' && (
                <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                  {volunteerSubmitted && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>{t('contact_page.form_success')}</span>
                    </div>
                  )}

                  <div className="p-4 rounded-2xl bg-forest-50 border border-forest-100 text-xs text-forest-800 leading-relaxed">
                    {t('contact_page.volunteer_desc')}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.form_name')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={volunteerForm.name}
                        onChange={(e) =>
                          setVolunteerForm({ ...volunteerForm, name: e.target.value })
                        }
                        placeholder={isTelugu ? 'మీ పూర్తి పేరు' : 'Full Name'}
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.form_phone')} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={volunteerForm.phone}
                        onChange={(e) =>
                          setVolunteerForm({ ...volunteerForm, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.vol_interest')} *
                      </label>
                      <select
                        value={volunteerForm.interest}
                        onChange={(e) =>
                          setVolunteerForm({ ...volunteerForm, interest: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      >
                        <option value="teaching">{t('contact_page.vol_options.teaching')}</option>
                        <option value="elderly">{t('contact_page.vol_options.elderly')}</option>
                        <option value="tailoring">{t('contact_page.vol_options.tailoring')}</option>
                        <option value="food">{t('contact_page.vol_options.food')}</option>
                        <option value="admin">{t('contact_page.vol_options.admin')}</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-charcoal-700">
                        {t('contact_page.vol_availability')} *
                      </label>
                      <select
                        value={volunteerForm.availability}
                        onChange={(e) =>
                          setVolunteerForm({ ...volunteerForm, availability: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800"
                      >
                        <option value="weekends">{t('contact_page.vol_avail_options.weekends')}</option>
                        <option value="weekdays">{t('contact_page.vol_avail_options.weekdays')}</option>
                        <option value="events">{t('contact_page.vol_avail_options.events')}</option>
                        <option value="remote">{t('contact_page.vol_avail_options.remote')}</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-charcoal-700">
                      {isTelugu ? 'మీ నైపుణ్యాలు / అనుభవం' : 'Relevant Skills / Experience'}
                    </label>
                    <textarea
                      rows={3}
                      value={volunteerForm.experience}
                      onChange={(e) =>
                        setVolunteerForm({ ...volunteerForm, experience: e.target.value })
                      }
                      placeholder={
                        isTelugu
                          ? 'ఉదా. పిల్లలకు లెక్కలు చెప్పగలను / కుట్టుమిషన్ నేర్పగలను...'
                          : 'e.g. Can teach science / have experience in elder companionship...'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-forest-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-800 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold text-sm shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{t('contact_page.vol_submit')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
