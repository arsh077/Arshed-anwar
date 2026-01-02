
import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Clock, Shield, CheckCircle } from 'lucide-react';

const BecomeVolunteerPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-12 text-white mb-16 shadow-2xl overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Empower Justice. Volunteer.</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl">
            Join a network of verified legal professionals providing real-time guidance to those who need it most.
          </p>
          <Link to="/lawyer-signup" className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-xl font-bold text-lg transition inline-block">
            Apply as Volunteer Lawyer
          </Link>
        </div>
        <Shield className="absolute top-10 right-10 h-64 w-64 text-white/5 -rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
        <div className="text-center">
          <Award className="h-12 w-12 text-blue-600 mx-auto mb-6" />
          <h3 className="text-xl font-bold mb-4">Give Back Effectively</h3>
          <p className="text-gray-600 italic">"First Aid" legal help can change a life in just 15 minutes of your time.</p>
        </div>
        <div className="text-center">
          <Clock className="h-12 w-12 text-blue-600 mx-auto mb-6" />
          <h3 className="text-xl font-bold mb-4">Total Flexibility</h3>
          <p className="text-gray-600">Set your own hours. Go online when you have a gap between client meetings.</p>
        </div>
        <div className="text-center">
          <Shield className="h-12 w-12 text-blue-600 mx-auto mb-6" />
          <h3 className="text-xl font-bold mb-4">CSR & Credits</h3>
          <p className="text-gray-600">Earn pro bono credits and professional recognition from your local Bar.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">What we require:</h2>
        <div className="space-y-6">
          {[
            "Valid Bar Enrollment number and State ID.",
            "Commitment to ethical, limited-scope guidance.",
            "Minimum 2 years of practice in your specialized field.",
            "Active and in good standing with your local regulatory body."
          ].map((item, i) => (
            <div key={i} className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-4 shrink-0" />
              <p className="text-gray-700 font-medium">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BecomeVolunteerPage;
