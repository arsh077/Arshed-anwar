import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MockService } from '../../services/mockData';
import { LeaveType } from '../../types';
import { useNavigate } from 'react-router-dom';

const LeaveRequestPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    leaveType: 'CASUAL' as LeaveType,
    startDate: '',
    endDate: '',
    isHalfDay: false,
    reason: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSubmitting(true);
    await MockService.submitLeaveRequest({
        ...formData,
        employeeId: user.id,
        status: 'PENDING'
    });
    setSubmitting(false);
    alert('Leave request submitted!');
    navigate('/employee');
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Apply for Leave</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Leave Type</label>
          <select
            value={formData.leaveType}
            onChange={(e) => setFormData({...formData, leaveType: e.target.value as LeaveType})}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border"
          >
            <option value="CASUAL">Casual Leave</option>
            <option value="SICK">Sick Leave</option>
            <option value="EARNED">Earned Leave</option>
            <option value="LOP">Loss Of Pay</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div>
                <label className="block text-sm font-medium text-gray-700">Start Date</label>
                <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">End Date</label>
                <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
            </div>
        </div>

        <div className="flex items-center">
            <input
                id="half-day"
                type="checkbox"
                checked={formData.isHalfDay}
                onChange={(e) => setFormData({...formData, isHalfDay: e.target.checked})}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="half-day" className="ml-2 block text-sm text-gray-900">
                Half Day
            </label>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700">Reason</label>
            <textarea
                rows={3}
                required
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
        </div>

        <div className="flex justify-end">
            <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default LeaveRequestPage;
