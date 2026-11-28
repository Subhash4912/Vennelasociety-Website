import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import FloatingActions from './components/FloatingActions';
import ScrollToTop from './components/ScrollToTop';
import SEOManager from './components/SEOManager';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import ChildEducation from './pages/ChildEducation';
import FoodSupport from './pages/FoodSupport';
import ElderlyCare from './pages/ElderlyCare';
import WomenEmpowerment from './pages/WomenEmpowerment';
import RuralDevelopment from './pages/RuralDevelopment';
import Gallery from './pages/Gallery';
import SuccessStories from './pages/SuccessStories';
import DonateUs from './pages/DonateUs';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language || 'en';
    localStorage.setItem('language', i18n.language || 'en');
  }, [i18n.language]);

  return (
    <BrowserRouter>
      <SEOManager />
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/child-education" element={<ChildEducation />} />
            <Route path="/programs/food-support" element={<FoodSupport />} />
            <Route path="/programs/elderly-care" element={<ElderlyCare />} />
            <Route path="/programs/women-empowerment" element={<WomenEmpowerment />} />
            <Route path="/programs/rural-development" element={<RuralDevelopment />} />
            <Route path="/government-initiatives" element={<Navigate to="/programs" replace />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/donate" element={<DonateUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <MobileBottomNav />
        <FloatingActions />
      </div>
    </BrowserRouter>
  );
}
