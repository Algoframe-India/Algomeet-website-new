import React from 'react';
import { Shield, Users, FileCheck, CheckCircle } from 'lucide-react';
import { securityData } from '../data/mock';

const iconMap = [Shield, Users, FileCheck, CheckCircle];

const Security = () => {
  return (
    <section id="security" className="py-24 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-600 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-teal-600/20 border border-teal-600/30 rounded-full mb-6">
            <span className="text-sm text-teal-400 font-semibold">GOVERNMENT-GRADE SECURITY</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {securityData.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {securityData.subtitle}
          </p>
        </div>

        {/* Security Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {securityData.features.map((feature, index) => {
            const Icon = iconMap[index];
            return (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-gray-900/60 to-gray-900/30 border border-gray-800 rounded-2xl hover:border-teal-600/50 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-600/20 rounded-xl flex items-center justify-center group-hover:bg-teal-600/30 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8">
          {['GDPR Compliant', 'HIPAA Ready', 'SOC 2 Type II', 'ISO 27001'].map((badge, index) => (
            <div
              key={index}
              className="px-6 py-3 bg-gray-900/50 border border-gray-800 rounded-lg backdrop-blur-sm"
            >
              <span className="text-gray-300 font-semibold">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Security;
