
import React from 'react';
import { Scale, Heart, Shield, Users } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Our Mission</h1>
        <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
          Access to legal guidance should not depend on wealth or connections.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Problem</h2>
          <div className="space-y-4 text-gray-600 text-lg">
            <p className="flex items-start">
              <span className="text-red-500 mr-3 font-bold">•</span>
              People don't know where to start when facing a legal crisis.
            </p>
            <p className="flex items-start">
              <span className="text-red-500 mr-3 font-bold">•</span>
              Lawyers are expensive and often inaccessible for basic questions.
            </p>
            <p className="flex items-start">
              <span className="text-red-500 mr-3 font-bold">•</span>
              Search engines often provide generic or flat-out incorrect advice.
            </p>
          </div>
        </div>
        <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
          <Users className="h-12 w-12 text-red-600 mb-4" />
          <p className="italic text-red-900">"Many people give up on their rights simply because they cannot afford the first 30 minutes of a consultation."</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div className="order-2 md:order-1 bg-blue-50 p-8 rounded-3xl border border-blue-100">
          <Scale className="h-12 w-12 text-blue-600 mb-4" />
          <p className="italic text-blue-900">"We bridge the gap between AI triage and human expertise to provide 'legal first aid'."</p>
        </div>
        <div className="order-1 md:order-2">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Solution</h2>
          <div className="space-y-4 text-gray-600 text-lg">
            <p className="flex items-start">
              <span className="text-blue-500 mr-3 font-bold">•</span>
              <strong>AI Triage:</strong> Smart intake to understand your problem.
            </p>
            <p className="flex items-start">
              <span className="text-blue-500 mr-3 font-bold">•</span>
              <strong>Human Lawyers:</strong> Real-time guidance from verified experts.
            </p>
            <p className="flex items-start">
              <span className="text-blue-500 mr-3 font-bold">•</span>
              <strong>Ethical Support:</strong> Safe, limited-scope advice focused on your next steps.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 text-white rounded-3xl p-12 text-center">
        <Heart className="h-12 w-12 text-red-400 mx-auto mb-6" />
        <h2 className="text-3xl font-bold mb-6">Who We Work With</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-gray-400 uppercase text-sm font-bold tracking-widest">
          <div>Bar Associations</div>
          <div>Legal-Tech Firms</div>
          <div>CSR Projects</div>
          <div>NGO Partners</div>
        </div>
        <div className="mt-12 pt-12 border-t border-gray-800">
          <p className="text-sm text-gray-500 max-w-xl mx-auto">
            Disclaimer: LegalLink provides guidance and procedural information. We do not provide full legal representation or establish an attorney-client relationship for litigation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
