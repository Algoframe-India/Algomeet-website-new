import React from 'react';
import { Shield, Server, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { ctaData } from '../data/mock';

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-teal-950/20 to-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-600/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Content Card */}
          <div className="p-12 bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-teal-600/30 rounded-3xl backdrop-blur-xl text-center">
            {/* Title */}
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {ctaData.title}
            </h2>
            
            {/* Subtitle */}
            <p className="text-xl text-gray-300 mb-12">
              {ctaData.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button 
                size="lg" 
                className="bg-teal-600 hover:bg-teal-700 text-white px-10 py-6 text-lg font-semibold shadow-lg shadow-teal-600/30 hover:shadow-teal-600/50 transition-all duration-300 group"
              >
                <Shield className="w-5 h-5 mr-2" />
                {ctaData.primaryCta}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/20 text-white hover:bg-white/10 px-10 py-6 text-lg font-semibold backdrop-blur-sm group"
              >
                <Server className="w-5 h-5 mr-2" />
                {ctaData.secondaryCta}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>

            {/* Trust Line */}
            <p className="text-gray-400 text-sm">
              No credit card required · Deploy in minutes · Enterprise support available
            </p>
          </div>

          {/* Bottom Tagline */}
          <div className="mt-12 text-center">
            <p className="text-3xl md:text-4xl text-white font-bold">
              Your Data. Your Servers. Your Rules.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
