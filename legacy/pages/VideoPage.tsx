
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, MicOff, Camera, CameraOff, PhoneOff, Settings, Shield } from 'lucide-react';

const VideoPage: React.FC = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      <div className="flex-grow relative flex items-center justify-center p-4">
        {/* Main Feed */}
        <div className="w-full h-full max-w-5xl bg-gray-900 rounded-3xl overflow-hidden relative shadow-2xl">
          <img src="https://picsum.photos/seed/lawyer_video/1280/720" className="w-full h-full object-cover opacity-80" alt="Lawyer Feed" />
          <div className="absolute bottom-6 left-6 flex items-center space-x-3">
             <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-white/20">SJ</div>
             <div className="text-white">
                <p className="font-bold text-lg">Sarah Jenkins, Esq.</p>
                <p className="text-xs text-blue-400 flex items-center"><Shield className="h-3 w-3 mr-1" /> Verified Connection</p>
             </div>
          </div>
          
          {/* Self Feed */}
          <div className="absolute top-6 right-6 w-48 h-32 bg-gray-800 rounded-2xl border-2 border-white/10 overflow-hidden shadow-lg">
             {isVideoOn ? (
               <div className="w-full h-full bg-gray-700 flex items-center justify-center text-white italic text-xs">Your Video</div>
             ) : (
               <div className="w-full h-full flex items-center justify-center bg-gray-900"><CameraOff className="h-6 w-6 text-gray-600" /></div>
             )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="h-24 bg-gray-900 border-t border-white/5 flex items-center justify-center space-x-6">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`p-4 rounded-full transition ${isMuted ? 'bg-red-500 text-white' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
        >
          {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
        </button>
        <button 
          onClick={() => setIsVideoOn(!isVideoOn)}
          className={`p-4 rounded-full transition ${!isVideoOn ? 'bg-red-500 text-white' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
        >
          {isVideoOn ? <Camera className="h-6 w-6" /> : <CameraOff className="h-6 w-6" />}
        </button>
        <button 
          onClick={() => navigate(`/feedback/${sessionId}`)}
          className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700 transition"
        >
          <PhoneOff className="h-6 w-6" />
        </button>
        <button className="p-4 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition">
          <Settings className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default VideoPage;
