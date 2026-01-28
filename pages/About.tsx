
import React from 'react';
import { Logo } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto pb-32 animate-fadeIn">
      <div className="bg-emerald-900 rounded-3xl overflow-hidden shadow-2xl mb-8">
        <div className="p-12 text-center text-white space-y-6">
           <Logo className="w-24 h-24 mx-auto" />
           <h2 className="text-4xl font-bold">Noor ul Burhan</h2>
           <p className="text-emerald-200 text-lg leading-relaxed">
             A spiritual journey at your fingertips. Bringing the wisdom of the Quran and the traditions of our faith to the modern world.
           </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
        <section className="space-y-4">
          <h3 className="text-2xl font-bold text-slate-800">Our Vision</h3>
          <p className="text-slate-600 leading-relaxed">
            Noor ul Burhan was created with the sole intention of making Islamic knowledge accessible, organized, and engaging for everyone. Whether you are seeking a daily recitation, a deep understanding through Tafseer, or spiritual guidance from our curated library, this app serves as your constant companion.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
           <div className="space-y-2">
              <h4 className="text-lg font-bold text-emerald-700">Authenticity</h4>
              <p className="text-slate-500 text-sm">We ensure all content provided is sourced from verified and authentic Islamic scholars and publications.</p>
           </div>
           <div className="space-y-2">
              <h4 className="text-lg font-bold text-emerald-700">Accessibility</h4>
              <p className="text-slate-500 text-sm">Our user interface is designed to be simple and intuitive for all age groups, prioritizing ease of use.</p>
           </div>
           <div className="space-y-2">
              <h4 className="text-lg font-bold text-emerald-700">Community</h4>
              <p className="text-slate-500 text-sm">Join a growing community of learners and seekers, sharing knowledge and support.</p>
           </div>
           <div className="space-y-2">
              <h4 className="text-lg font-bold text-emerald-700">Digital Progress</h4>
              <p className="text-slate-500 text-sm">We utilize modern technology to preserve and promote ancient wisdom in a format suitable for the digital age.</p>
           </div>
        </section>

        <section className="pt-8 border-t border-slate-100 text-center">
           <p className="text-slate-400 text-xs">Version 1.0.0 • © 2024 Noor ul Burhan Community</p>
           <p className="text-slate-400 text-xs mt-1 italic">Made with love for the Ummah</p>
        </section>
      </div>
    </div>
  );
};

export default About;
