import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Copy,
  Check,
  MessageCircle,
  AlertCircle,
  Building,
  QrCode,
  Package
} from 'lucide-react';

export default function DonateUs() {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => {
      setCopiedField(null);
    }, 2500);
  };

  const whatsappMessage = encodeURIComponent(
    isTelugu
      ? 'నమస్కారం వెన్నెల రూరల్ & అర్బన్ డెవలప్‌మెంట్ సొసైటీ, ఆదోని, నేను మీ సేవా కార్యక్రమాల కోసం విరాళం అందించాను. అధికారిక రసీదు కొరకు నా లావాదేవీ వివరాలు జత చేస్తున్నాను.'
      : 'Hello Vennela Rural & Urban Development Society, Adoni, I have made a donation towards your social welfare programs. Please find my transaction details attached for the official receipt.'
  );

  return (
    <div className="bg-cream-100 text-charcoal-900 min-h-screen">
      {/* Header Banner */}
      <section className="bg-forest-950 text-white pt-36 sm:pt-40 lg:pt-44 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/assets/images/real/subpage-hero-court-arch.jpg"
            alt="Support Vennela Rural & Urban Development Society, Adoni"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-forest-800 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-400/30">
            {isTelugu ? 'పారదర్శక సహకారం' : 'Transparent Public Giving'}
          </span>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold text-cream-100 ${isTelugu ? 'font-telugu' : 'font-display'}`}>
            {t('donation_page.title')}
          </h1>
          <p className="text-base sm:text-xl text-forest-200 max-w-3xl mx-auto leading-relaxed">
            {t('donation_page.subtitle')}
          </p>
        </div>
      </section>

      {/* Transparency & Non-80G Verification Notice */}
      <section className="py-8 bg-amber-50/80 border-b border-amber-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-1" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wide">
              {isTelugu ? 'పారదర్శకత & చట్టపరమైన సమాచారం' : 'Legal & Non-Profit Transparency Disclosure'}
            </h3>
            <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
              {t('donation_page.disclaimer')}
            </p>
          </div>
        </div>
      </section>

      {/* Main Donation Options */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: UPI Donation Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-forest-100 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-forest-950 font-display">
                    {t('donation_page.upi_title')}
                  </h2>
                  <p className="text-xs text-charcoal-600">
                    {t('donation_page.upi_desc')}
                  </p>
                </div>
              </div>

              {/* QR Image Placeholder Representation */}
              <div className="p-4 bg-cream-50 rounded-2xl border-2 border-forest-100 flex flex-col items-center justify-center shadow-inner">
                <img
                  src="/images/upi-qr.svg"
                  alt="Official UPI QR Code - Vennela Rural & Urban Development Society, Adoni"
                  className="w-64 sm:w-72 h-auto rounded-xl shadow-md"
                  loading="lazy"
                />
                <p className="text-xs text-forest-800 font-semibold mt-3 text-center">
                  {isTelugu
                    ? 'ఏదైనా UPI యాప్ ద్వారా స్కాన్ చేసి విరాళం అందించండి'
                    : 'Scan with any UPI App (GPay, PhonePe, Paytm, BHIM)'}
                </p>
              </div>

              {/* UPI ID with Copy Action */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wide">
                  {t('donation_page.upi_id_label')}
                </label>
                <div className="flex items-center justify-between p-3.5 bg-forest-50 border border-forest-200 rounded-xl">
                  <span className="font-mono text-sm sm:text-base font-bold text-forest-900 select-all">
                    {t('donation_page.upi_id_value')}
                  </span>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        t('donation_page.upi_id_value'),
                        'upi_id'
                      )
                    }
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest-800 hover:bg-forest-900 text-white text-xs font-bold transition-colors cursor-pointer"
                    aria-label="Copy UPI ID"
                  >
                    {copiedField === 'upi_id' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>{t('donation_page.copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t('donation_page.copy_btn')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Impact Photo Card */}
            <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-forest-100 bg-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/assets/images/real/donation-welfare-support.jpg"
                  alt="Smiles of children and elders empowered by your kindness"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-5">
                  <p className="text-white text-xs sm:text-sm font-medium">
                    {isTelugu ? 'మీ ప్రతి రూపాయి ఒక నిస్సహాయుడి జీవితంలో వెలుగు నింపుతుంది' : 'Every rupee creates genuine smiles and restored dignity'}
                  </p>
                </div>
              </div>
            </div>

            {/* In-Kind / Material Contributions Box */}
            <div className="bg-forest-900 text-white p-8 rounded-3xl border border-white/10 shadow-lg space-y-4">
              <div className="flex items-center gap-3">
                <Package className="w-6 h-6 text-gold-400" />
                <h3 className="text-lg font-bold text-cream-100 font-display">
                  {t('donation_page.in_kind_title')}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-forest-200 leading-relaxed">
                {t('donation_page.in_kind_desc')}
              </p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/919703644225?text=${encodeURIComponent(
                    isTelugu
                      ? 'నమస్కారం, నేను వస్తు రూపంలో (సరుకులు, బట్టలు, కుట్టుమిషన్లు) విరాళం ఇవ్వాలనుకుంటున్నాను.'
                      : 'Hello, I would like to offer an in-kind material contribution (grains, clothes, sewing supplies).'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-gold-400 hover:text-gold-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>{isTelugu ? 'వస్తు రూప విరాళాల కొరకు వాట్సాప్ చేయండి' : 'Coordinate In-Kind Giving on WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Bank Details & Instructions */}
          <div className="lg:col-span-7 space-y-8">
            {/* Bank Transfer Details Card */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-forest-100 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-forest-800 text-gold-400 flex items-center justify-center">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-forest-950 font-display">
                    {t('donation_page.bank_title')}
                  </h2>
                  <p className="text-xs text-charcoal-600">
                    {isTelugu ? 'నేరుగా నెఫ్ట్ / ఆర్‌టీజీఎస్ / ఐఎంపీఎస్ ద్వారా బదిలీ చేయండి' : 'Direct Electronic Bank Transfer Details'}
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                {/* Account Holder */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-forest-50/70 rounded-xl border border-forest-100 gap-2">
                  <div>
                    <span className="text-xs text-charcoal-600 block">
                      {t('donation_page.bank_holder_label')}
                    </span>
                    <span className="font-semibold text-sm text-forest-950">
                      {t('donation_page.bank_holder_value')}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        t('donation_page.bank_holder_value'),
                        'holder'
                      )
                    }
                    className="self-start sm:self-center text-xs font-bold text-forest-800 hover:text-gold-600 px-2 py-1 rounded bg-white border border-forest-200 transition-colors cursor-pointer"
                  >
                    {copiedField === 'holder' ? t('donation_page.copied') : 'Copy'}
                  </button>
                </div>

                {/* Bank Name */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-forest-50/70 rounded-xl border border-forest-100 gap-2">
                  <div>
                    <span className="text-xs text-charcoal-600 block">
                      {t('donation_page.bank_name_label')}
                    </span>
                    <span className="font-semibold text-sm text-forest-950">
                      {t('donation_page.bank_name_value')}
                    </span>
                  </div>
                </div>

                {/* Account Number */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-forest-50/70 rounded-xl border border-forest-100 gap-2">
                  <div>
                    <span className="text-xs text-charcoal-600 block">
                      {t('donation_page.bank_acc_label')}
                    </span>
                    <span className="font-mono font-bold text-sm sm:text-base text-forest-950">
                      {t('donation_page.bank_acc_value')}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        t('donation_page.bank_acc_value'),
                        'acc_no'
                      )
                    }
                    className="self-start sm:self-center text-xs font-bold text-forest-800 hover:text-gold-600 px-2 py-1 rounded bg-white border border-forest-200 transition-colors cursor-pointer"
                  >
                    {copiedField === 'acc_no' ? t('donation_page.copied') : 'Copy'}
                  </button>
                </div>

                {/* IFSC Code */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-forest-50/70 rounded-xl border border-forest-100 gap-2">
                  <div>
                    <span className="text-xs text-charcoal-600 block">
                      {t('donation_page.bank_ifsc_label')}
                    </span>
                    <span className="font-mono font-bold text-sm text-forest-950">
                      {t('donation_page.bank_ifsc_value')}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        t('donation_page.bank_ifsc_value'),
                        'ifsc'
                      )
                    }
                    className="self-start sm:self-center text-xs font-bold text-forest-800 hover:text-gold-600 px-2 py-1 rounded bg-white border border-forest-200 transition-colors cursor-pointer"
                  >
                    {copiedField === 'ifsc' ? t('donation_page.copied') : 'Copy'}
                  </button>
                </div>

                {/* Branch */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-forest-50/70 rounded-xl border border-forest-100 gap-2">
                  <div>
                    <span className="text-xs text-charcoal-600 block">
                      {t('donation_page.bank_branch_label')}
                    </span>
                    <span className="font-semibold text-sm text-forest-950">
                      {t('donation_page.bank_branch_value')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-forest-100 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-forest-950 font-display">
                {t('donation_page.instructions_title')}
              </h3>

              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((stepNum) => (
                  <div key={stepNum} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-forest-800 text-gold-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {stepNum}
                    </span>
                    <p className="text-sm text-charcoal-700 leading-relaxed">
                      {t(`donation_page.step${stepNum}`)}
                    </p>
                  </div>
                ))}
              </div>

              {/* WhatsApp Action Button */}
              <div className="pt-4 border-t border-forest-100">
                <a
                  href={`https://wa.me/919703644225?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-xl shadow-emerald-600/25 transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t('donation_page.whatsapp_btn')}</span>
                </a>
                <p className="text-[11px] text-charcoal-500 text-center mt-2">
                  {isTelugu
                    ? 'స్క్రీన్‌షాట్ పంపిన 24 గంటల్లో అధికారిక రసీదు అందించబడుతుంది.'
                    : 'Official Society Receipt will be issued within 24 hours of verification.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
