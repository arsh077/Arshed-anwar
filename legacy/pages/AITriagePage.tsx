
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAITriage } from '../services/geminiService';
import { TriageResponse, LegalDomain } from '../types';
import { 
  Send, 
  Loader2, 
  AlertCircle, 
  ChevronRight, 
  MessageSquare, 
  Video, 
  Scale, 
  ShieldCheck,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

const AITriagePage: React.FC = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TriageResponse | null>(null);

  const handleTriage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const triageResult = await getAITriage(input);
      setResult(triageResult);
    } catch (err) {
      console.error(err);
      setError("Failed to process your request. Please try again or use direct support.");
    } finally {
      setIsLoading(false);
    }
  };

  const connectToLawyer = (type: 'chat' | 'video') => {
    // Generate a pseudo session ID
    const sessionId = Math.random().toString(36).substring(7);
    navigate(`/${type}/${sessionId}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Start Your Legal Consultation</h1>
        <p className="text-gray-600">Tell us what's happening. Our AI will analyze your situation and prepare you for a lawyer.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8">
          {!result ? (
            <form onSubmit={handleTriage} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Describe your issue in detail
                </label>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full h-48 p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none text-gray-800"
                  placeholder="Example: My landlord just sent me a 3-day notice to vacate even though I paid rent last week. I have the receipts but they aren't listening..."
                  required
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-xl flex items-start space-x-3 text-sm text-blue-700">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                <p>All information provided is confidential and encrypted. This triage process helps us match you with the right specialist.</p>
              </div>

              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition flex items-center justify-center space-x-2 disabled:bg-blue-300 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Analyzing your situation...</span>
                  </>
                ) : (
                  <>
                    <span>Submit & Match</span>
                    <Send className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-100 rounded-2xl">
                    <Scale className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{result.domain}</h2>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      result.urgency === 'High' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {result.urgency} Urgency
                    </span>
                  </div>
                </div>
                <button onClick={() => setResult(null)} className="text-sm text-gray-500 hover:text-blue-600">
                  Edit Issue
                </button>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl space-y-4">
                <h3 className="font-bold text-gray-800">Case Summary</h3>
                <p className="text-gray-700 leading-relaxed italic">"{result.summary}"</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-gray-800 flex items-center">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                    Recommended Next Steps
                  </h3>
                  <ul className="space-y-2">
                    {result.recommendedActions.map((action, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start">
                        <span className="mr-2 text-blue-500">•</span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold text-gray-800 flex items-center">
                    <HelpCircle className="h-5 w-5 text-blue-500 mr-2" />
                    Lawyer May Ask:
                  </h3>
                  <ul className="space-y-2">
                    {result.followUpQuestions.map((q, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start">
                        <span className="mr-2 text-blue-500">•</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="font-bold text-lg text-gray-900">Connect with a Lawyer Now</h3>
                  <p className="text-sm text-gray-500">Volunteers specialized in {result.domain} are available.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => connectToLawyer('chat')}
                    className="flex items-center justify-center space-x-3 bg-blue-600 text-white p-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-md"
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span>Start Secure Chat</span>
                  </button>
                  <button 
                    onClick={() => connectToLawyer('video')}
                    className="flex items-center justify-center space-x-3 bg-indigo-600 text-white p-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-md"
                  >
                    <Video className="h-5 w-5" />
                    <span>Start Video Call</span>
                  </button>
                </div>
                <p className="mt-6 text-center text-xs text-gray-400">
                  By clicking connect, you agree to our Terms of Use and acknowledge that this session provides limited-scope guidance only.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl flex items-center space-x-2">
              <AlertCircle className="h-5 w-5" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "24/7 Availability", desc: "Our AI is always here, and lawyers are usually available within 15 minutes." },
          { title: "Legal First Aid", desc: "Focusing on immediate clarity and procedural guidance for your rights." },
          { title: "Verified Experts", desc: "Every lawyer on our platform is verified and currently in good standing." }
        ].map((feat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-900 mb-1">{feat.title}</h4>
            <p className="text-sm text-gray-500">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AITriagePage;
