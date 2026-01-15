
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Send, 
  Paperclip, 
  Phone, 
  Video, 
  Shield, 
  AlertTriangle, 
  Clock, 
  LogOut,
  ChevronLeft,
  CheckCircle2
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'client' | 'lawyer';
  timestamp: Date;
}

const ChatPage: React.FC = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLawyerTyping, setIsLawyerTyping] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial messages
    setMessages([
      { 
        id: '1', 
        sender: 'lawyer', 
        text: "Hello, I'm Sarah. I've reviewed your case summary. How can I best help you clarify your situation today?", 
        timestamp: new Date() 
      }
    ]);

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'client',
      text: input,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInput('');
    
    // Mock response
    setIsLawyerTyping(true);
    setTimeout(() => {
      setIsLawyerTyping(false);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'lawyer',
        text: "I see. Based on what you've said, the most important thing is to keep a paper trail of all communications. Have you already sent them a formal written response via registered mail?",
        timestamp: new Date()
      }]);
    }, 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="relative">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">SJ</div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Sarah Jenkins, Esq.</h3>
            <p className="text-xs text-green-600 font-medium">Verified Lawyer • Specialized in Tenancy</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center space-x-2 text-sm font-semibold text-gray-500">
            <Clock className="h-4 w-4" />
            <span>Time remaining: <span className={timeLeft < 300 ? 'text-red-500' : 'text-blue-600'}>{formatTime(timeLeft)}</span></span>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Voice Call">
              <Phone className="h-5 w-5" />
            </button>
            <button onClick={() => navigate(`/video/${sessionId}`)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Video Call">
              <Video className="h-5 w-5" />
            </button>
            <button onClick={() => navigate(`/feedback/${sessionId}`)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition" title="End Session">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        {/* Messages */}
        <div className="flex-grow flex flex-col bg-gray-50 overflow-hidden">
          <div className="bg-yellow-50 px-6 py-2 border-b border-yellow-100 flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <p className="text-[10px] uppercase font-bold text-yellow-700 tracking-wider">Disclaimer: This session provides legal guidance, not full representation.</p>
          </div>
          
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'client' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] md:max-w-[70%] p-4 rounded-2xl shadow-sm ${
                  m.sender === 'client' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed">{m.text}</p>
                  <span className={`text-[10px] mt-1 block ${m.sender === 'client' ? 'text-blue-100' : 'text-gray-400'}`}>
                    {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLawyerTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl border border-gray-100 rounded-tl-none shadow-sm flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t">
            <form onSubmit={sendMessage} className="flex items-center space-x-3 max-w-5xl mx-auto">
              <button type="button" className="p-2 text-gray-400 hover:text-blue-600">
                <Paperclip className="h-5 w-5" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message here..."
                className="flex-grow p-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition outline-none"
              />
              <button 
                type="submit" 
                disabled={!input.trim()}
                className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:bg-gray-300"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Info Sidebar (Hidden on small mobile) */}
        <div className="hidden lg:block w-80 bg-white border-l p-6 overflow-y-auto">
          <div className="space-y-8">
            <section>
              <h4 className="text-xs uppercase font-bold text-gray-400 mb-4 tracking-widest">Case Context</h4>
              <div className="bg-blue-50 p-4 rounded-xl space-y-3">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-bold text-blue-900">Verified Advice</span>
                </div>
                <p className="text-xs text-blue-800 leading-relaxed">AI Triage categorization: <span className="font-bold">Tenancy Law</span></p>
                <p className="text-xs text-blue-800 leading-relaxed italic">"Landlord threatening eviction despite full payment."</p>
              </div>
            </section>

            <section>
              <h4 className="text-xs uppercase font-bold text-gray-400 mb-4 tracking-widest">Lawyer's Credentials</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span className="text-xs font-medium text-gray-700">Bar #99283748 - Active</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span className="text-xs font-medium text-gray-700">Pro Bono Volunteer since 2021</span>
                </div>
              </div>
            </section>

            <section className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <h4 className="text-xs font-bold text-gray-700 mb-2">Emergency?</h4>
              <p className="text-[10px] text-gray-500">If you are in immediate danger or facing a court deadline today, call emergency services or a local legal aid office directly.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
