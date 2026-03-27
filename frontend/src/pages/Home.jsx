import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Solution from '../components/Solution';
import Features from '../components/Features';
import UseCases from '../components/UseCases';
import Comparison from '../components/Comparison';
import Security from '../components/Security';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <UseCases />
      <Comparison />
      <Security />
      <CTA />
      <Footer />
    </div>
  );
};

export default Home;
