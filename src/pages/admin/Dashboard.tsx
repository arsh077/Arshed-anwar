import React from 'react';
import { USERS, ATTENDANCE, LEAVES } from '../../services/mockData';
import { Users, Clock, Calendar, AlertTriangle } from 'lucide-react';

const AdminDashboard: React.FC = () => {
    // Quick calculations for dashboard
    const totalEmployees = USERS.length;
    const presentToday = ATTENDANCE.filter(a => a.date === new Date().toISOString().split('T')[0] && a.status === 'PRESENT').length;
    const onLeaveToday = LEAVES.filter(l => {
        const today = new Date().toISOString().split('T')[0];
        return l.startDate <= today && l.endDate >= today && l.status === 'APPROVED';
    }).length;
    const absent = totalEmployees - presentToday - onLeaveToday; // Simplistic

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Employees</p>
                            <p className="text-2xl font-bold text-gray-900">{totalEmployees}</p>
                        </div>
                        <Users className="text-blue-500" size={32} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Present Today</p>
                            <p className="text-2xl font-bold text-gray-900">{presentToday} <span className="text-sm font-normal text-gray-400">({Math.round(presentToday/totalEmployees*100)}%)</span></p>
                        </div>
                        <Clock className="text-green-500" size={32} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
                     <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">On Leave</p>
                            <p className="text-2xl font-bold text-gray-900">{onLeaveToday}</p>
                        </div>
                        <Calendar className="text-yellow-500" size={32} />
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
                     <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Absent / Not In</p>
                            <p className="text-2xl font-bold text-gray-900">{absent}</p>
                        </div>
                        <AlertTriangle className="text-red-500" size={32} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        <div className="flex items-center text-sm">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                            <span className="text-gray-500">Arshad Admin logged in at 9:00 AM</span>
                        </div>
                         <div className="flex items-center text-sm">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            <span className="text-gray-500">Emma Employee requested Casual Leave</span>
                        </div>
                         <div className="flex items-center text-sm">
                            <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                            <span className="text-gray-500">Manoj Manager approved leave for Sam Staff</span>
                        </div>
                    </div>
                </div>

                 <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Attendance Trends</h3>
                    <div className="h-48 flex items-center justify-center bg-gray-50 rounded border border-dashed border-gray-300">
                        <span className="text-gray-400">Chart Placeholder</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
