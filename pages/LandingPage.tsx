
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  MessageCircle, 
  Clock, 
  CheckCircle2, 
  Users, 
  Scale, 
  Home, 
  Briefcase, 
  AlertTriangle,
  FileText
} from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white pt-24 pb-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Get legal guidance when you <br className="hidden md:block" /> need it. Real lawyers. <span className="text-blue-300 underline decoration-blue-400">Real time.</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Chat or video-call a verified lawyer for basic legal advice in minutes. Secure, confidential, and completely free for those in need.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/triage" className="bg-white text-blue-800 px-8 py-4 rounded-xl text-lg font-bold shadow-xl hover:bg-blue-50 transition transform hover:-translate-y-1">
              Talk to a Lawyer
            </Link>
            <Link to="/become-volunteer" className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl border border-blue-400 hover:bg-blue-500 transition transform hover:-translate-y-1">
              Volunteer as a Lawyer
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-blue-200">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-5 w-5" />
              <span>Verified Professionals</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5" />
              <span>No Hidden Fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <span>Secure Chat</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Simple 4-Step Process</h2>
            <p className="mt-4 text-gray-600">Bridging the gap between you and justice.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: FileText, title: "Describe Issue", text: "Tell us about your problem in plain English." },
              { icon: Scale, title: "AI Triage", text: "Our AI asks specific questions to sort your issue." },
              { icon: Users, title: "Connect", text: "Get matched with a verified volunteer lawyer." },
              { icon: CheckCircle2, title: "Get Guidance", text: "Receive expert advice via secure chat or video." }
            ].map((step, idx) => (
              <div key={idx} className="relative p-6 text-center group">
                <div className="mx-auto h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.text}</p>
                {idx < 3 && <div className="hidden lg:block absolute top-1/4 -right-4 w-8 h-0.5 bg-gray-200"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Law */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Where We Can Help</h2>
            <p className="mt-4 text-gray-600 italic">Specialized guidance for common legal challenges.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: Users, title: "Family Law", desc: "Divorce, custody, and more." },
              { icon: Home, title: "Tenancy", desc: "Eviction, deposits, rent." },
              { icon: Briefcase, title: "Employment", desc: "Unfair dismissal, contracts." },
              { icon: AlertTriangle, title: "Criminal", desc: "Basic guidance on rights." },
              { icon: ShieldCheck, title: "Consumer", desc: "Faulty goods, refund rights." }
            ].map((area, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 text-center">
                <area.icon className="h-10 w-10 text-blue-500 mx-auto mb-4" />
                <h4 className="font-bold text-gray-900 mb-2">{area.title}</h4>
                <p className="text-xs text-gray-500">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Impact / Trust */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <img 
                src="https://picsum.photos/seed/legal1/800/600" 
                alt="Justice" 
                className="rounded-3xl shadow-2xl object-cover h-[400px] w-full"
              />
            </div>
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 leading-tight">Access to justice shouldn't depend on your bank balance.</h2>
              <p className="text-lg text-gray-600">
                Millions of people face legal crises every year without professional help. We believe that everyone deserves "First Aid" for their legal problems.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                  <p className="text-gray-700"><strong>Verified Lawyers:</strong> Every volunteer is checked against state bar records.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                  <p className="text-gray-700"><strong>Secure & Private:</strong> Bank-grade encryption for all communications.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                  <p className="text-gray-700"><strong>Mission Driven:</strong> Supported by bar associations and CSR projects.</p>
                </div>
              </div>
              <div className="pt-4">
                <Link to="/about" className="text-blue-600 font-semibold hover:underline flex items-center">
                  Learn more about our mission
                  <Scale className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to resolve your issue?</h2>
          <p className="text-blue-100 text-lg">Don't wait until it becomes a crisis. Our volunteers are online and ready to help.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link to="/triage" className="bg-blue-500 hover:bg-blue-400 text-white px-10 py-4 rounded-xl font-bold transition shadow-lg">
                Get Started Now
             </Link>
             <Link to="/faq" className="bg-transparent border-2 border-white/30 hover:bg-white/10 text-white px-10 py-4 rounded-xl font-bold transition">
                Read FAQs
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
