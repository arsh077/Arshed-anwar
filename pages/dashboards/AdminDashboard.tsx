
import React from 'react';
import { UserProfile } from '../../types';
import { ShieldCheck, Users, Activity, Flag } from 'lucide-react';

interface Props {
  user: UserProfile | null;
}

const AdminDashboard: React.FC<Props> = ({ user }) => {
  if (user?.role !== 'ADMIN') return <div className="p-20 text-center">Access Denied.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-10">Admin Control Center</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Active Lawyers", val: "1,248", icon: ShieldCheck, color: "blue" },
          { label: "Total Users", val: "45.2k", icon: Users, color: "indigo" },
          { label: "Live Sessions", val: "142", icon: Activity, color: "green" },
          { label: "Reports", val: "3", icon: Flag, color: "red" }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.val}</p>
            </div>
            <stat.icon className={`h-8 w-8 text-${stat.color}-600`} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Pending Lawyer Verification</h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                  <div>
                    <p className="text-sm font-bold">Johnathan Smith, Esq.</p>
                    <p className="text-xs text-gray-400">California Bar #99283</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg font-bold">APPROVE</button>
                  <button className="text-xs bg-red-100 text-red-600 px-3 py-1.5 rounded-lg font-bold">REJECT</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold mb-6">System Health</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs font-bold mb-2 uppercase">
                <span>AI Triage Accuracy</span>
                <span>94%</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full"><div className="bg-blue-600 h-full w-[94%] rounded-full"></div></div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold mb-2 uppercase">
                <span>Lawyer Availability Coverage</span>
                <span>88%</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full"><div className="bg-indigo-600 h-full w-[88%] rounded-full"></div></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
