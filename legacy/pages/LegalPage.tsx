
import React from 'react';
import { useParams } from 'react-router-dom';

const LegalPage: React.FC = () => {
  const { page } = useParams();
  
  const content: Record<string, { title: string, body: string }> = {
    terms: {
      title: "Terms of Use",
      body: "By using LegalLink, you acknowledge that this platform provides informational guidance only and does not constitute full legal representation or a binding attorney-client relationship for litigation purposes..."
    },
    privacy: {
      title: "Privacy Policy",
      body: "We value your privacy. Your data is encrypted using bank-grade security. We do not sell your personal information to third parties..."
    },
    disclaimer: {
      title: "Legal Disclaimer",
      body: "The information provided on this site is not legal advice, but general guidance on legal issues commonly encountered. LegalLink is a technology platform connecting users with volunteers..."
    },
    conduct: {
      title: "Code of Conduct",
      body: "All volunteers and users must adhere to a standard of professional respect. Harassment, unethical advice, or falsification of credentials will result in immediate permanent banning..."
    }
  };

  const current = content[page || 'terms'] || content.terms;

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">{current.title}</h1>
      <div className="prose prose-blue max-w-none bg-white p-10 rounded-3xl border border-gray-100 shadow-sm">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {current.body}
          {"\n\n"}
          Last updated: May 2024.
        </p>
      </div>
    </div>
  );
};

export default LegalPage;
