
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Home, 
  Briefcase, 
  ShoppingBag, 
  Scale, 
  CheckCircle, 
  AlertCircle,
  X 
} from 'lucide-react';

const PracticeAreasPage: React.FC = () => {
  const areas = [
    {
      id: 'family',
      icon: Users,
      title: "Family Law",
      color: "blue",
      canHelp: ["Child custody basics", "Divorce proceedings guidance", "Domestic violence resources", "Adoption procedure explanation"],
      cannotHelp: ["Handling complex asset distribution", "Representing you in court", "Drafting binding prenuptial agreements"]
    },
    {
      id: 'tenancy',
      icon: Home,
      title: "Tenancy & Rent",
      color: "green",
      canHelp: ["Eviction notice responses", "Security deposit disputes", "Lease agreement clarification", "Repair request procedures"],
      cannotHelp: ["Handling high-value commercial leases", "Physical attendance at property inspections", "Suing your landlord for you"]
    },
    {
      id: 'employment',
      icon: Briefcase,
      title: "Employment Law",
      color: "purple",
      canHelp: ["Unfair dismissal advice", "Wage theft guidance", "Contract term review", "Discrimination reporting basics"],
      cannotHelp: ["Class action litigation", "Negotiating million-dollar severance", "Ongoing HR mediation"]
    },
    {
      id: 'consumer',
      icon: ShoppingBag,
      title: "Consumer Disputes",
      color: "orange",
      canHelp: ["Product refund rights", "Service contract disputes", "Scam identification", "Small claims court guidance"],
      cannotHelp: ["Product liability mass torts", "Complex corporate fraud", "International trade disputes"]
    },
    {
      id: 'criminal',
      icon: Scale,
      title: "Basic Criminal Guidance",
      color: "red",
      canHelp: ["Explanation of legal rights", "Bail process overview", "Understanding charge implications", "Traffic violation guidance"],
      cannotHelp: ["Criminal defense in court", "Ongoing witness protection", "Investigative services"]
    }
  ];

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-20">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Our Practice Areas</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto italic">
            Providing "First Aid" for a wide range of common legal issues.
          </p>
        </div>

        <div className="space-y-24">
          {areas.map((area, idx) => (
            <div key={area.id} className={`flex flex-col md:flex-row gap-12 items-start ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2 space-y-6">
                <div className={`inline-flex items-center space-x-3 text-${area.color}-600 bg-${area.color}-50 px-4 py-2 rounded-full`}>
                  <area.icon className="h-6 w-6" />
                  <span className="font-bold text-lg">{area.title}</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Expert guidance for {area.title.toLowerCase()}</h2>
                <p className="text-gray-600 leading-relaxed">
                  Our volunteers specialize in helping you navigate the complexities of {area.title.toLowerCase()} issues. We focus on providing you with the procedural knowledge needed to handle the situation correctly from the start.
                </p>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    We can help with:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {area.canHelp.map((item, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-center">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="md:w-1/2 w-full">
                <div className="bg-red-50 p-8 rounded-3xl border border-red-100 shadow-sm h-full">
                  <h4 className="font-bold text-red-900 mb-4 flex items-center">
                    <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                    Important Limitations
                  </h4>
                  <p className="text-sm text-red-800 mb-6">
                    Our service is designed for initial guidance and triage. For your protection and ethical compliance, our volunteers cannot:
                  </p>
                  <ul className="space-y-4">
                    {area.cannotHelp.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <X className="h-4 w-4 text-red-400 mr-3 mt-1 shrink-0" />
                        <span className="text-sm font-medium text-red-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t border-red-200">
                    <p className="text-xs text-red-600 font-bold uppercase tracking-wider">Note:</p>
                    <p className="text-xs text-red-700 mt-1 italic">If your case requires full representation, we can provide you with a directory of local legal aid firms.</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="bg-blue-600 text-white rounded-3xl p-12 shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">Don't see your issue listed?</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">Our AI intake system can often identify which broad category your unique problem falls into. Start a session to find out.</p>
            <Link to="/triage" className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold hover:bg-blue-50 transition shadow-lg">
              Run AI Triage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticeAreasPage;
