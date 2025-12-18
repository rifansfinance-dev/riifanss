
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Performance from './components/Performance';
import Footer from './components/Footer';
import WaiveServices from './components/WaiveServices';
import BackToTop from './components/BackToTop';
import { Section, Card } from './components/Shared';
import { Check, Scale, MessageCircle, Lock } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';
import { Terms, Privacy, Complaints, Contact, AboutPage, GoalPage, VisionPage, MessagePage, MissionPage, ServicesPage } from './components/StaticPages';
import WaiveRequestForm from './components/WaiveRequestForm';

const IntroSection = () => {
  const { t, direction } = useLanguage();
  return (
    <Section id="intro">
      <Card className="!py-4">
        <p className={`${direction === 'rtl' ? 'text-right' : 'text-left'} m-0 text-muted dark:text-gray-300 leading-7 transition-colors`}>
          {t('intro_text')}
        </p>
      </Card>
    </Section>
  );
};

const StorySection = () => {
  const { t, direction } = useLanguage();
  return (
    <Section id="story">
      <Card className="bg-story-gradient dark:bg-none dark:bg-[#1a0520] border-gold/90 shadow-xl">
        <h2 className={`text-[18px] font-extrabold text-brand dark:text-gold mb-2 ${direction === 'rtl' ? 'text-right' : 'text-left'} transition-colors`}>{t('story_title')}</h2>
        <div className={`space-y-3 text-[12px] leading-7 text-muted dark:text-gray-300 ${direction === 'rtl' ? 'text-right' : 'text-left'} transition-colors`}>
          <p>{t('story_p1')}</p>
          <p>{t('story_p2')}</p>
          <p>{t('story_p3')}</p>
        </div>
      </Card>
    </Section>
  );
};

const WhySection = () => {
  const { t, direction } = useLanguage();
  return (
    <Section id="why-rv">
      <Card>
        <div className={`mb-3 ${direction === 'rtl' ? 'text-right' : 'text-left'}`}>
          {t('why_eyebrow') && <div className="text-[11px] font-bold text-gold mb-1">{t('why_eyebrow')}</div>}
          {t('why_title') && <h2 className="text-[18px] font-extrabold text-brand dark:text-gray-100 mb-1.5 transition-colors">{t('why_title')}</h2>}
          {t('why_subtitle') && <div className="text-[12px] text-muted dark:text-gray-400 leading-relaxed transition-colors">{t('why_subtitle')}</div>}
        </div>
        <div className="grid grid-cols-1 gap-2.5">
          {[
            { icon: <Check size={14} />, title: t('why_1_title'), text: t('why_1_text') },
            { icon: <Scale size={14} />, title: t('why_2_title'), text: t('why_2_text') },
            { icon: <MessageCircle size={14} />, title: t('why_3_title'), text: t('why_3_text') },
            { icon: <Lock size={14} />, title: t('why_4_title'), text: t('why_4_text') }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="w-[26px] h-[26px] rounded-full bg-gradient-to-br from-white to-[#F6F0E4] border border-gold/70 flex items-center justify-center text-gold shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="text-[13px] font-extrabold text-brand dark:text-gray-100 mb-0.5 transition-colors">{item.title}</div>
                <div className="text-[12px] text-muted dark:text-gray-400 transition-colors">{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
};

const LandingPage: React.FC = () => (
  <div className="w-full max-w-full overflow-hidden flex flex-col items-center">
    <div className="w-full max-w-full overflow-hidden relative">
      <Header />
      <Hero />
      <div className="relative -mt-10 z-10 w-full max-w-full overflow-hidden">
        <IntroSection />
        <About />
        <StorySection />
        <WhySection />
        <Performance />
        <WaiveServices />
        <Footer />
      </div>
    </div>
    <BackToTop />
  </div>
);

const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const getComponent = () => {
    switch(route) {
      case '#/services': return <ServicesPage />;
      case '#/terms': return <Terms />;
      case '#/privacy': return <Privacy />;
      case '#/complaints': return <Complaints />;
      case '#/contact': return <Contact />;
      case '#/about': return <AboutPage />;
      case '#/goal': return <GoalPage />;
      case '#/vision': return <VisionPage />;
      case '#/message': return <MessagePage />;
      case '#/mission': return <MissionPage />;
      case '#/waive-form': return <WaiveRequestForm onClose={() => window.location.hash = '#/'} />;
      default: return <LandingPage />;
    }
  };

  return (
    <main className="w-full max-w-full overflow-hidden mx-auto min-h-screen bg-page dark:bg-[#06010a] transition-colors duration-300 relative">
      {getComponent()}
    </main>
  );
};

export default App;
