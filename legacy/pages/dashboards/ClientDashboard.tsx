
import React from 'react';
import { Link } from 'react-router-dom';
import { UserProfile } from '../../types';
import { 
  PlusCircle, 
  MessageSquare, 
  History, 
  User, 
  ChevronRight, 
  Clock, 
  FileText,
  Video
} from 'lucide-react';

interface Props {
  user: UserProfile | null;
}

const ClientDashboard: React.FC<Props> = ({ user }) => {
  if (!user) return <div className="p-20 text-center">Please log in to view your dashboard.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}</h1>
          <p className="text-gray-500">Your legal aid hub</p>
        </div>
        <Link to="/triage" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg flex items-center space-x-2">
          <PlusCircle className="h-5 w-5" />
          <span>New Consultation</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active / Pending Sessions */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <MessageSquare className="h-5 w-5 text-blue-500 mr-2" />
              Active Sessions
            </h3>
            
            <div className="space-y-4">
              {/* Mock Active Session */}
              <div className="p-5 border border-blue-100 rounded-2xl bg-blue-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white border border-blue-200 rounded-full flex items-center justify-center text-blue-600">
                    <Video className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Tenancy Rights - Case #2938</h4>
                    <p className="text-xs text-gray-500 flex items-center mt-0.5">
                      <Clock className="h-3 w-3 mr-1" /> Started 15 mins ago with Sarah J.
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                   <Link to="/chat/active" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition">
                    Continue
                   </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <History className="h-5 w-5 text-gray-500 mr-2" />
              Past Consultations
            </h3>
            <div className="divide-y divide-gray-100">
              {[
                { title: "Employment Contract Review", date: "Oct 12, 2023", lawyer: "Mark Stevens", type: "Chat" },
                { title: "Consumer Refund Dispute", date: "Sep 28, 2023", lawyer: "Anita Roy", type: "Video" },
                { title: "Family Law Guidance", date: "Aug 15, 2023", lawyer: "James Chen", type: "Chat" }
              ].map((session, i) => (
                <div key={i} className="py-4 flex items-center justify-between group cursor-pointer hover:bg-gray-50 transition px-2 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{session.title}</h4>
                      <p className="text-xs text-gray-500">{session.date} • with {session.lawyer}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-blue-500" />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold mx-auto mb-4">
              {user.name.charAt(0)}
            </div>
            <h3 className="font-bold text-gray-900">{user.name}</h3>
            <p className="text-xs text-gray-500 mb-6">{user.email}</p>
            <button className="w-full border border-gray-200 py-2.5 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition flex items-center justify-center space-x-2">
              <User className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          </div>

          <div className="bg-indigo-600 rounded-2xl shadow-lg p-6 text-white">
            <h4 className="font-bold mb-2">Need immediate help?</h4>
            <p className="text-xs text-indigo-100 mb-4 leading-relaxed">Our premium support connects you with local pro-bono law firms for long-term representation.</p>
            <button className="w-full bg-white text-indigo-600 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-50 transition">
              View Legal Partners
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h4 className="text-sm font-bold text-gray-900 mb-4">Useful Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-xs text-blue-600 hover:underline flex items-center">
                  <FileText className="h-3.5 w-3.5 mr-2" />
                  Tenant Rights Handbook 2024
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-blue-600 hover:underline flex items-center">
                  <FileText className="h-3.5 w-3.5 mr-2" />
                  Filing for Small Claims Court
                </a>
              </li>
              <li>
                <a href="#" className="text-xs text-blue-600 hover:underline flex items-center">
                  <FileText className="h-3.5 w-3.5 mr-2" />
                  Legal Terms Explained
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
