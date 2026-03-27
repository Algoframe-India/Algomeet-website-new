import React from 'react';
import { AlertTriangle, Database, FileWarning, ShieldAlert } from 'lucide-react';
import { problemData } from '../data/mock';

const iconMap = {
  0: Database,
  1: FileWarning,
  2: ShieldAlert,
  3: AlertTriangle
};

const Problem = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {problemData.title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {problemData.subtitle}
          </p>
        </div>

        {/* Problem Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {problemData.points.map((point, index) => {
            const Icon = iconMap[index];
            return (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-red-950/30 to-red-900/10 border border-red-900/30 rounded-2xl hover:border-red-700/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-900/30 rounded-xl flex items-center justify-center group-hover:bg-red-900/50 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {point.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-2xl text-gray-300 font-semibold">
            Your trade secrets. Your internal strategies.{' '}
            <span className="text-red-400">Your confidential conversations.</span>
          </p>
          <p className="text-xl text-gray-400 mt-4">
            All sitting in a third-party database.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;
