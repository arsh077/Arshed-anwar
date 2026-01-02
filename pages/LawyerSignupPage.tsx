
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Briefcase, FileText, CheckCircle } from 'lucide-react';
import { UserRole } from '../types';

interface Props {
  onLogin: (role: UserRole) => void;
}

const LawyerSignupPage: React.FC<Props> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const handleComplete = () => {
    onLogin(UserRole.LAWYER);
    navigate('/dashboard/lawyer');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold">Volunteer Registration</h1>
        <p className="text-gray-500">Step {step} of 3</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Personal & Professional Info</h2>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="p-3 rounded-xl border border-gray-200 w-full" />
              <input type="text" placeholder="Bar Enrollment #" className="p-3 rounded-xl border border-gray-200 w-full" />
            </div>
            <input type="email" placeholder="Work Email" className="p-3 rounded-xl border border-gray-200 w-full" />
            <select className="w-full p-3 rounded-xl border border-gray-200">
              <option>Primary Practice Area</option>
              <option>Family Law</option>
              <option>Tenancy</option>
              <option>Employment</option>
            </select>
            <button onClick={() => setStep(2)} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Next: Verification</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Document Upload</h2>
            <p className="text-sm text-gray-500 italic">Please upload copies of your Bar ID and a valid Government ID.</p>
            <div className="border-2 border-dashed border-gray-200 p-10 rounded-2xl text-center">
              <FileText className="h-10 w-10 text-gray-400 mx-auto mb-2" />
              <p className="text-xs text-gray-400">Drag and drop or click to upload PDFs</p>
            </div>
            <button onClick={() => setStep(3)} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Verify & Continue</button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 text-center">
            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-10 w-10" />
            </div>
            <h2 className="text-2xl font-bold">Application Submitted!</h2>
            <p className="text-gray-600">Our team will verify your Bar credentials within 24 hours. You will receive an email once approved.</p>
            <button onClick={handleComplete} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Go to Dashboard (Pending)</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LawyerSignupPage;
