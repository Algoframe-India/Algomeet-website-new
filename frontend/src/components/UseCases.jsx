import React from 'react';
import { Building2, Heart, Landmark, Briefcase } from 'lucide-react';
import { useCasesData } from '../data/mock';

const iconMap = [Building2, Heart, Landmark, Briefcase];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {useCasesData.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {useCasesData.subtitle}
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {useCasesData.cases.map((useCase, index) => {
            const Icon = iconMap[index];
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-teal-600/50 transition-all duration-300"
              >
                {/* Background Image */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                  <img
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
                </div>

                {/* Content */}
                <div className="relative p-8">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-teal-600/20 rounded-xl flex items-center justify-center group-hover:bg-teal-600/30 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-teal-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors duration-300">
                        {useCase.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {useCase.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Decorative Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
