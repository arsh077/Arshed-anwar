
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQPage: React.FC = () => {
  const faqs = [
    {
      category: "For Users",
      items: [
        { q: "Is this service really free?", a: "Yes, our core guidance sessions are free of charge, supported by our partners and the generosity of volunteer lawyers." },
        { q: "Can I get a lawyer to represent me in court?", a: "LegalLink focus on 'legal first aid'. We provide guidance and next steps. If you need full representation, we can help guide you toward local legal aid offices." },
        { q: "Is my data private?", a: "Absolutely. All chat and video sessions are end-to-end encrypted and we adhere to strict data protection policies." }
      ]
    },
    {
      category: "For Lawyers",
      items: [
        { q: "How are pro-bono hours tracked?", a: "The platform automatically logs session durations and provides monthly reports that can be submitted to your local Bar Association." },
        { q: "Am I creating a full attorney-client relationship?", a: "Sessions are defined as 'limited-scope guidance'. Users agree to terms that clarify this does not constitute full representation for litigation." }
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold text-center mb-16">Frequently Asked Questions</h1>
      
      {faqs.map((cat, i) => (
        <div key={i} className="mb-12">
          <h2 className="text-xl font-bold text-blue-600 mb-6 uppercase tracking-wider">{cat.category}</h2>
          <div className="space-y-4">
            {cat.items.map((item, j) => (
              <div key={j} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQPage;
