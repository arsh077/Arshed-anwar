import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MockService, USERS, LEAVES } from '../../services/mockData';
import { User, LeaveRequest } from '../../types';
import { Users, FileText, CheckCircle, XCircle } from 'lucide-react';

const ManagerDashboard: React.FC = () => {
    const { user } = useAuth();
    const [team, setTeam] = useState<User[]>([]);
    const [pendingLeaves, setPendingLeaves] = useState<LeaveRequest[]>([]);

    useEffect(() => {
        if (user) {
            // Find users reporting to this manager
            const myTeam = USERS.filter(u => u.reportsTo === user.id);
            setTeam(myTeam);

            // Find pending leaves for team members
            const teamIds = myTeam.map(t => t.id);
            const pending = LEAVES.filter(l => teamIds.includes(l.employeeId) && l.status === 'PENDING');
            setPendingLeaves(pending);
        }
    }, [user]);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Manager Dashboard</h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white shadow rounded-lg p-6 flex items-center">
                    <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                        <Users size={24} />
                    </div>
                    <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Team Members</p>
                        <p className="text-lg font-semibold text-gray-900">{team.length}</p>
                    </div>
                </div>
                <div className="bg-white shadow rounded-lg p-6 flex items-center">
                    <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                        <FileText size={24} />
                    </div>
                    <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Pending Leave Requests</p>
                        <p className="text-lg font-semibold text-gray-900">{pendingLeaves.length}</p>
                    </div>
                </div>
            </div>

            {/* Pending Approvals */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Pending Approvals</h3>
                </div>
                <ul className="divide-y divide-gray-200">
                    {pendingLeaves.length === 0 ? (
                        <li className="px-4 py-4 text-sm text-gray-500">No pending approvals.</li>
                    ) : (
                        pendingLeaves.map(leave => {
                            const employee = team.find(t => t.id === leave.employeeId);
                            return (
                                <li key={leave.id} className="px-4 py-4 sm:px-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <p className="text-sm font-medium text-blue-600 truncate">{employee?.name}</p>
                                            <p className="mt-1 text-sm text-gray-500">
                                                {leave.leaveType} | {leave.startDate} to {leave.endDate}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">Reason: {leave.reason}</p>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium hover:bg-green-200">
                                                <CheckCircle size={16} className="mr-1" /> Approve
                                            </button>
                                            <button className="flex items-center px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium hover:bg-red-200">
                                                <XCircle size={16} className="mr-1" /> Reject
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            );
                        })
                    )}
                </ul>
            </div>

             {/* Team Status (Simplified) */}
             <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Team Status</h3>
                </div>
                 <div className="px-4 py-4">
                     <p className="text-sm text-gray-500">Mock Data: Everyone is present except those on leave.</p>
                 </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;
