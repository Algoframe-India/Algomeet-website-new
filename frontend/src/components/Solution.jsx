import React from 'react';
import { Shield, Lock, HardDrive } from 'lucide-react';
import { solutionData } from '../data/mock';

const iconMap = [Shield, Lock, HardDrive];

const Solution = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-teal-600/20 border border-teal-600/30 rounded-full mb-6">
            <span className="text-sm text-teal-400 font-semibold">THE ALGOMEET DIFFERENCE</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {solutionData.title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {solutionData.subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {solutionData.features.map((feature, index) => {
            const Icon = iconMap[index];
            return (
              <div
                key={index}
                className="group relative p-8 bg-gradient-to-b from-gray-900/50 to-gray-900/20 border border-teal-600/20 rounded-2xl hover:border-teal-600/50 transition-all duration-300 backdrop-blur-sm"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-teal-600/0 group-hover:bg-teal-600/5 rounded-2xl transition-colors duration-300" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-teal-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-600/30 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-teal-400" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-teal-600/10 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-20 text-center">
          <div className="inline-block p-8 bg-gradient-to-r from-teal-600/10 via-teal-600/5 to-teal-600/10 border border-teal-600/30 rounded-2xl backdrop-blur-sm">
            <p className="text-2xl md:text-3xl text-white font-bold">
              Algomeet changes that.
            </p>
            <p className="text-xl text-gray-300 mt-4">
              Deploy it on your own servers. Your data never leaves your infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
