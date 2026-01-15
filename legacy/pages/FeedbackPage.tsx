
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ThumbsUp, CheckCircle } from 'lucide-react';

const FeedbackPage: React.FC = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-md mx-auto py-24 text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
        <p className="text-gray-500 mb-8">Your feedback helps us maintain high quality guidance for the community.</p>
        <button onClick={() => navigate('/dashboard/client')} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg">Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100">
        <h1 className="text-3xl font-bold text-center mb-4">Rate Your Session</h1>
        <p className="text-center text-gray-500 mb-10">How was your interaction with Sarah Jenkins, Esq.?</p>
        
        <div className="flex justify-center space-x-4 mb-10">
          {[1, 2, 3, 4, 5].map((s) => (
            <button key={s} onClick={() => setRating(s)} className="p-1">
              <Star className={`h-10 w-10 ${rating >= s ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
            </button>
          ))}
        </div>

        <div className="space-y-6">
          <textarea placeholder="Any specific feedback or notes? (Optional)" className="w-full h-32 p-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
          
          <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-2xl">
            <ThumbsUp className="h-5 w-5 text-blue-600" />
            <p className="text-sm text-blue-800 font-medium">Was the advice helpful?</p>
            <div className="flex space-x-2 ml-auto">
               <button className="px-3 py-1 bg-white rounded-lg border border-blue-200 text-xs font-bold">YES</button>
               <button className="px-3 py-1 bg-white rounded-lg border border-blue-200 text-xs font-bold">NO</button>
            </div>
          </div>

          <button 
            onClick={() => setSubmitted(true)}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition"
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;
