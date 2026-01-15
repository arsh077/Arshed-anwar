
import React from 'react';
import { Search, MessageSquare, Video, CheckCircle, ShieldCheck } from 'lucide-react';

const HowItWorksPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">How It Works</h1>
        <p className="text-xl text-gray-600">Simple, secure, and transparent legal assistance.</p>
      </div>

      <div className="mb-24">
        <h2 className="text-2xl font-bold text-blue-600 mb-10 flex items-center">
          <span className="bg-blue-100 p-2 rounded-lg mr-4">1</span> For Clients (Seeking Advice)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: Search, title: "Select Issue", desc: "Choose your legal area like Tenancy or Family Law." },
            { icon: ShieldCheck, title: "AI Triage", desc: "Answer a few AI-powered questions to summarize your case." },
            { icon: Video, title: "Connect", desc: "Choose between instant secure chat or a 15-min video call." },
            { icon: CheckCircle, title: "Next Steps", desc: "Receive a summary of the session and recommended actions." }
          ].map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative">
              <step.icon className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-24">
        <h2 className="text-2xl font-bold text-indigo-600 mb-10 flex items-center">
          <span className="bg-indigo-100 p-2 rounded-lg mr-4">2</span> For Lawyers (Volunteering)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, title: "Verification", desc: "Sign up and provide your Bar Enrollment details for verification." },
            { icon: MessageSquare, title: "Availability", desc: "Toggle your online status whenever you have 15-30 mins free." },
            { icon: Search, title: "Review", desc: "See AI-generated summaries before accepting a consultation." },
            { icon: CheckCircle, title: "Advise", desc: "Provide high-impact, limited-scope guidance to those in need." }
          ].map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <step.icon className="h-10 w-10 text-indigo-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-600 text-white p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold mb-4">Start your session today</h2>
          <p className="text-blue-100">Our average wait time to connect with a verified volunteer is under 12 minutes.</p>
        </div>
        <a href="/#/triage" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition shadow-xl">
          Get Help Now
        </a>
      </div>
    </div>
  );
};

export default HowItWorksPage;
