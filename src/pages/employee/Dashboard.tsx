import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MockService } from '../../services/mockData';
import { AttendanceRecord, LeaveBalance } from '../../types';
import { Clock, Calendar, CheckCircle, AlertCircle, LogIn, LogOut } from 'lucide-react';

const EmployeeDashboard: React.FC = () => {
  const { user } = useAuth();
  const [todayAttendance, setTodayAttendance] = useState<AttendanceRecord | null>(null);
  const [leaveBalance, setLeaveBalance] = useState<LeaveBalance | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        const date = new Date().toISOString().split('T')[0];
        const attendances = await MockService.getEmployeeAttendance(user.id);
        const today = attendances.find(a => a.date === date);
        setTodayAttendance(today || null);

        const balance = await MockService.getLeaveBalance(user.id);
        setLeaveBalance(balance);
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleClockIn = async () => {
    if (user) {
      await MockService.clockIn(user.id);
      // Refresh
      const date = new Date().toISOString().split('T')[0];
      setTodayAttendance({
        id: Math.random().toString(),
        employeeId: user.id,
        date: date,
        clockInTime: new Date().toISOString(),
        status: 'PRESENT',
        locationVerified: true // Mock
      });
    }
  };

  const handleClockOut = async () => {
    if (user && todayAttendance) {
      await MockService.clockOut(user.id);
      setTodayAttendance({
        ...todayAttendance,
        clockOutTime: new Date().toISOString()
      });
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Attendance</h2>
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Date: {new Date().toLocaleDateString()}</p>
            {todayAttendance ? (
                <div className="mt-2 space-y-1">
                    <p className="text-green-600 font-medium flex items-center">
                        <CheckCircle size={16} className="mr-1" />
                        Present
                    </p>
                    <p className="text-sm">Clock In: {new Date(todayAttendance.clockInTime!).toLocaleTimeString()}</p>
                    {todayAttendance.clockOutTime && (
                        <p className="text-sm">Clock Out: {new Date(todayAttendance.clockOutTime).toLocaleTimeString()}</p>
                    )}
                </div>
            ) : (
                <p className="mt-2 text-yellow-600 font-medium flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    Not clocked in yet
                </p>
            )}
          </div>

          <div className="mt-4 md:mt-0">
            {!todayAttendance ? (
                <button
                    onClick={handleClockIn}
                    className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 transition"
                >
                    <LogIn size={20} />
                    <span>Clock In</span>
                </button>
            ) : !todayAttendance.clockOutTime ? (
                 <button
                    onClick={handleClockOut}
                    className="flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg shadow hover:bg-red-700 transition"
                >
                    <LogOut size={20} />
                    <span>Clock Out</span>
                </button>
            ) : (
                <div className="text-gray-500 font-medium">Shift Completed</div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Casual Leave</h3>
            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-blue-600">{leaveBalance?.casual.total! - leaveBalance?.casual.used!}</span>
                <span className="text-sm text-gray-500">Available</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${(leaveBalance?.casual.used! / leaveBalance?.casual.total!) * 100}%` }}></div>
            </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Sick Leave</h3>
            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-green-600">{leaveBalance?.sick.total! - leaveBalance?.sick.used!}</span>
                <span className="text-sm text-gray-500">Available</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${(leaveBalance?.sick.used! / leaveBalance?.sick.total!) * 100}%` }}></div>
            </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Earned Leave</h3>
            <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-purple-600">{leaveBalance?.earned.total! - leaveBalance?.earned.used!}</span>
                <span className="text-sm text-gray-500">Available</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: `${(leaveBalance?.earned.used! / leaveBalance?.earned.total!) * 100}%` }}></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
