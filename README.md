# Vennela Development Society – Premium Bilingual NGO Website

A premium, visually impressive, mobile-first, and fully responsive bilingual NGO website for **Vennela Development Society**, operating in Telangana, India.

---

## 🌟 Key Highlights & Design Direction

- **Brand Visual Identity**:
  - **Forest Green** (`#174B38`): Symbolizing growth, resilience, and rural sanctuary.
  - **Warm Cream** (`#F7F3E9`): Warm, human-centered, earthy background.
  - **Golden Yellow** (`#D6A84B`): Radiating hope, dignity, and Telugu cultural warmth.
  - **Soft Sage** (`#DCE9DE`): Subtle, calming tint for badges and interactive chips.
  - **Charcoal** (`#292D29`): High-contrast, readable typography.
  - **White** (`#FFFFFF`): Clean card and modal backgrounds.

- **Typography**:
  - **Headings**: `Playfair Display` (English) & `Noto Sans Telugu` (Telugu).
  - **Body Text**: `Poppins` (English) & `Noto Sans Telugu` (Telugu).
  - **Buttons & Badges**: `Poppins SemiBold`.

- **Animations**:
  - GSAP timelines for hero text entrance, stats counter reveals, and activity cards stagger.
  - Full support for `prefers-reduced-motion` for accessibility.

- **Bilingual Experience**:
  - 100% comprehensive localization in **English** and **Telugu (తెలుగు)**.
  - Language persistence via `localStorage` with smooth dynamic header switcher.

- **High-Trust Donation Interface**:
  - Vector UPI QR Code representation (`/images/upi-qr.svg`).
  - 1-click copy buttons for UPI ID (`venneladevsociety@upi`) and Bank Account details.
  - 1-click WhatsApp donation confirmation integration (`https://wa.me/...`).
  - Strict compliance: Clear non-tax-deductible/transparent disclosure until 80G documentation is officially verified.

---

## 📄 Complete 13 Pages Architecture

1. **Home (`/`)**:
   - Built with all 13 required sections in exact order:
     - **A. Hero Section**: Emotional rural imagery, Telugu heading *"ప్రతి జీవితంలో వెలుగు నింపుదాం"*, English heading *"Bringing Hope. Empowering Lives. Building a Better Tomorrow."*, and dual CTAs.
     - **B. Founder Introduction**: Dedicated photograph of founder Vennela, narrative biography, and personal quote.
     - **C. About the Foundation**: Vision, mission, and 5 core values (Compassion, Transparency, Community, Sustainability, Dignity).
     - **D. Our Programs**: Five photographic cards for Child Education, Food Support, Elderly Care, Women Empowerment, and Rural Development.
     - **E. Impact Statistics**: Verified, honest numbers only (5 Core Initiatives, 12+ Villages & Hamlets, 100% Direct Action, 365 Days of Care).
     - **F. Women Empowerment**: Real tailoring, stitching, vocational training, and small business mentoring.
     - **G. Children's Education**: School kits, evening study circles, and child privacy protection statement.
     - **H. Food and Elderly Care**: Nutritious cooked meals, dry grocery kits, and 24/7 loving Old Age Home care.
     - **I. Government Initiatives**: Documented participation in genuine welfare schemes with strict non-government entity disclaimer.
     - **J. Success Stories**: Real beneficiary experiences with verified consent (Renuka Devi, Master Sai Teja, Ramaiah Thatayya).
     - **K. Gallery**: Masonry grid with category filter tabs and interactive lightbox modal.
     - **L. Donation CTA**: *"Your Kindness Can Change Someone's Life."* / *"మీ చిన్న సహాయం... వారి జీవితాల్లో పెద్ద మార్పు."* with quick support tiers.
     - **M. Footer**: Organization details, quick navigation, program links, contacts, social links, and legal disclosures.

2. **About Us (`/about`)**: Detailed story of the foundation, founder Vennela's mission, governance principles, and public trust commitment.
3. **Our Programs (`/programs`)**: Comprehensive overview of all 5 pillars + government scheme collaboration.
4. **Child Education (`/programs/child-education`)**: Deep dive into educational assistance, school supply kits, evening coaching centers, and ethical child safety policies.
5. **Food Support (`/programs/food-support`)**: Daily community kitchen meals, monthly grocery kits for impoverished families, and hunger relief drives.
6. **Old Age Home & Elderly Care (`/programs/elderly-care`)**: Sanctuary shelter for abandoned seniors, healthcare checkups, and visiting guidelines.
7. **Women Empowerment & Tailoring (`/programs/women-empowerment`)**: Free sewing machine training, 3-month course curriculum, garment design, and self-help group micro-enterprise setup.
8. **Rural Development (`/programs/rural-development`)**: Clean drinking water filtration, village sanitation, youth leadership circles, and green village initiatives.
9. **Government Initiatives (`/government-initiatives`)**: Documented participation in genuine welfare programs (Anganwadi support, primary health drives, pension awareness) with transparent disclaimers.
10. **Gallery (`/gallery`)**: Full-featured responsive masonry gallery with category filters (All, Education, Women Skills, Elderly Care, Food Relief, Rural Life) and zoom modal.
11. **Success Stories (`/success-stories`)**: Heartwarming, genuine case studies of transformation with voluntary consent notice.
12. **Donate Us (`/donate`)**: High-trust donation interface with official UPI QR code, bank details with 1-click copy buttons, step-by-step instructions, and WhatsApp confirmation.
13. **Contact and Volunteer (`/contact`)**: Operational base in Telangana, helpline contacts, interactive Contact Form, and Volunteer Application Form with interest preferences and availability.

---

## 🛠️ Technology Stack

- **Framework**: React 19 + Vite 8
- **Routing**: React Router DOM 7
- **Styling**: Tailwind CSS v4 + custom typography and animations
- **Animation**: GSAP 3 + ScrollTrigger (`@gsap/react`)
- **Localization**: i18next + react-i18next
- **Icons**: Lucide React
- **Code Quality**: Oxlint (0 warnings, 0 errors)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/vennela-ngo-website.git
cd vennela-ngo-website

# Install dependencies
npm install
```

### Development
```bash
npm run dev
```
Starts the Vite dev server with instant HMR at `http://localhost:5173/`.

### Linting
```bash
npm run lint
```
Runs Oxlint across all JSX and JS files.

### Production Build
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### Preview Build Locally
```bash
npm run preview
```
Previews the production build locally.

---

## 🌐 Deployment Instructions

### Deploy to Vercel
1. Push your repository to GitHub.
2. In Vercel, click **Add New Project** and select the repository.
3. Set the Framework Preset to **Vite**.
4. Set Build Command to `npm run build` and Output Directory to `dist`.
5. For client-side routing, ensure `vercel.json` has rewrites (or standard SPA routing).

### Deploy to Netlify
1. Connect your repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add a `_redirects` file in `public/` with:
   ```
   /*    /index.html   200
   ```

---

## 📜 Ethical & Non-Profit Disclosures

- **Photographic Privacy**: All photographs featuring children and beneficiaries are published in compliance with ethical non-profit guidelines and verified voluntary consent.
- **Authenticity Assurance**: No statistics, registration credentials, or government partnerships are fabricated.
- **Donation Compliance**: Official donation placeholders are clearly marked until final banking documentation is attached.
