import React from 'react';
import TopUtilityBar from '../components/TopUtilityBar/TopUtilityBar';
import Header from '../components/Header/Header';
import HomeBanner from '../components/HomeBanner/HomeBanner';
import MotionGraphics from '../components/MotionGraphics/MotionGraphics';
import ServicesSection from '../components/ServicesSection/ServicesSection';
import Footer from '../components/Footer/Footer';
import BonusContent from '../components/BonusContent/BonusContent';

const Home = () => {
  return (
    <>
      <TopUtilityBar />
      <Header />
      <main>


        <HomeBanner />
        <BonusContent />
        <MotionGraphics />
        <ServicesSection />

      </main>
      <Footer />
    </>
  );
};

export default Home;