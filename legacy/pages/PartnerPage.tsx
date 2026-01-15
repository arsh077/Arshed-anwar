
import React from 'react';
import { Handshake, Building2, Briefcase, Mail } from 'lucide-react';

const PartnerPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Partner With Us</h1>
        <p className="text-xl text-gray-500">Scale the impact of legal aid through technology and collaboration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <Building2 className="h-10 w-10 text-blue-600 mb-6" />
          <h2 className="text-2xl font-bold mb-4">Bar Councils & Law Societies</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We provide bar associations with a digital-first platform to manage their pro-bono obligations and track the social impact of their members.
          </p>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>• Member verification API integration</li>
            <li>• Pro-bono hour tracking & reporting</li>
            <li>• Regional legal aid data analytics</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <Briefcase className="h-10 w-10 text-indigo-600 mb-6" />
          <h2 className="text-2xl font-bold mb-4">Law Firms & CSR Wings</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Help your firm fulfill its social responsibility by sponsoring sessions or creating dedicated volunteer pools for specific legal domains.
          </p>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>• Custom white-labeled portals</li>
            <li>• Exclusive firm-wide dashboard</li>
            <li>• Brand recognition on platform sessions</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-50 rounded-3xl p-12 max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold text-center mb-8">Get in Touch</h3>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" placeholder="Organization Name" className="p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" />
            <input type="email" placeholder="Contact Email" className="p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <select className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500">
            <option>Partnership Model</option>
            <option>CSR Sponsorship</option>
            <option>Volunteer Pool Management</option>
            <option>Technology Integration</option>
          </select>
          <textarea placeholder="Tell us how you want to help..." className="w-full h-32 p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition flex items-center justify-center space-x-2">
            <Mail className="h-5 w-5" />
            <span>Send Partnership Request</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default PartnerPage;
