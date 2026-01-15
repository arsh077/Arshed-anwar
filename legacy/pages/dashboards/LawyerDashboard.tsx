
import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { Power, MessageSquare, History, User, Settings, Clock, Star } from 'lucide-react';

interface Props {
  user: UserProfile | null;
}

const LawyerDashboard: React.FC<Props> = ({ user }) => {
  const [isOnline, setIsOnline] = useState(false);

  if (!user) return <div className="p-20 text-center text-gray-400">Please sign in as a lawyer.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lawyer Dashboard</h1>
          <p className="text-gray-500">Managing your pro-bono availability</p>
        </div>
        <button 
          onClick={() => setIsOnline(!isOnline)}
          className={`flex items-center space-x-3 px-8 py-3 rounded-full font-bold transition shadow-lg ${
            isOnline ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          <Power className="h-5 w-5" />
          <span>{isOnline ? 'Online & Ready' : 'Go Online'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            {!isOnline ? (
              <div className="py-12">
                <Clock className="h-16 w-16 text-gray-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">You are currently offline</h3>
                <p className="text-gray-500 max-w-sm mx-auto">Toggle the switch above to start receiving incoming legal aid requests from the community.</p>
              </div>
            ) : (
              <div className="py-12 animate-pulse">
                <div className="h-4 w-4 bg-green-500 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-gray-900">Waiting for requests...</h3>
                <p className="text-gray-500">We'll alert you as soon as a client is matched to your practice area.</p>
              </div>
            )}
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <History className="h-5 w-5 mr-2 text-blue-600" />
              Recent Consultations
            </h3>
            <div className="space-y-4">
              <div className="p-4 border border-gray-100 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm">Tenant Eviction Case #1029</h4>
                  <p className="text-xs text-gray-400">Yesterday • 22 mins session</p>
                </div>
                <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-lg font-bold">COMPLETED</span>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-6">Your Stats</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-blue-50 rounded-2xl">
                <span className="block text-2xl font-bold text-blue-600">12</span>
                <span className="text-[10px] text-blue-400 uppercase font-bold">Sessions</span>
              </div>
              <div className="p-4 bg-indigo-50 rounded-2xl">
                <span className="block text-2xl font-bold text-indigo-600">4.8h</span>
                <span className="text-[10px] text-indigo-400 uppercase font-bold">Pro Bono</span>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center space-x-1 text-yellow-500">
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <span className="ml-2 text-sm font-bold text-gray-700">4.9/5</span>
            </div>
          </div>
          
          <div className="bg-gray-900 text-white rounded-2xl p-8">
            <h3 className="font-bold mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Practice Settings
            </h3>
            <div className="space-y-4 text-sm text-gray-400">
              <p>Primary: <span className="text-white">Tenancy Law</span></p>
              <p>Secondary: <span className="text-white">Family Law</span></p>
              <button className="w-full py-2 rounded-lg border border-gray-700 hover:bg-gray-800 transition">Update Specialties</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDashboard;
