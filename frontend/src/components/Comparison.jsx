import React from 'react';
import { Check, X } from 'lucide-react';
import { comparisonData } from '../data/mock';

const Comparison = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {comparisonData.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Why organizations choose Algomeet over traditional platforms
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-b from-gray-900/50 to-gray-900/20 border border-gray-800 rounded-2xl overflow-hidden backdrop-blur-sm">
            {/* Table Header */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-gray-900/50 border-b border-gray-800">
              <div className="text-gray-400 font-semibold">Feature</div>
              <div className="text-center text-gray-400 font-semibold">Traditional Platforms</div>
              <div className="text-center text-teal-400 font-semibold">Algomeet</div>
            </div>

            {/* Table Rows */}
            {comparisonData.features.map((feature, index) => (
              <div
                key={index}
                className={`grid grid-cols-3 gap-4 p-6 ${
                  index !== comparisonData.features.length - 1 ? 'border-b border-gray-800/50' : ''
                } hover:bg-gray-900/30 transition-colors duration-200`}
              >
                <div className="text-white font-medium">{feature.name}</div>
                <div className="flex items-center justify-center space-x-2">
                  <X className="w-5 h-5 text-red-400" />
                  <span className="text-gray-400">{feature.traditional}</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Check className="w-5 h-5 text-teal-400" />
                  <span className="text-white font-semibold">{feature.algomeet}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Statement */}
          <div className="mt-12 text-center">
            <p className="text-2xl text-white font-bold mb-4">
              The choice is clear.
            </p>
            <p className="text-lg text-gray-400">
              Your data. Your servers. Your rules.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
