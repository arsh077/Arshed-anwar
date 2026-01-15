import { User, AttendanceRecord, LeaveRequest, LeaveBalance, Notification } from '../types';

// Initial Mock Data

export const USERS: User[] = [
  {
    id: '1',
    name: 'Arshad Admin',
    email: 'admin@legalsuccess.in',
    role: 'ADMIN',
    designation: 'CEO',
    department: 'Management',
    status: 'ACTIVE',
    dateJoined: '2025-01-01'
  },
  {
    id: '2',
    name: 'Manoj Manager',
    email: 'manager@legalsuccess.in',
    role: 'MANAGER',
    designation: 'Team Lead',
    department: 'Engineering',
    status: 'ACTIVE',
    dateJoined: '2025-02-01',
    reportsTo: '1'
  },
  {
    id: '3',
    name: 'Emma Employee',
    email: 'employee@legalsuccess.in',
    role: 'EMPLOYEE',
    designation: 'Software Engineer',
    department: 'Engineering',
    status: 'ACTIVE',
    dateJoined: '2025-03-01',
    reportsTo: '2'
  },
    {
    id: '4',
    name: 'Sam Staff',
    email: 'sam@legalsuccess.in',
    role: 'EMPLOYEE',
    designation: 'Junior Dev',
    department: 'Engineering',
    status: 'ACTIVE',
    dateJoined: '2025-04-01',
    reportsTo: '2'
  }
];

export const ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'a1',
    employeeId: '3',
    date: new Date().toISOString().split('T')[0],
    clockInTime: new Date(new Date().setHours(9, 5, 0)).toISOString(),
    status: 'PRESENT',
    locationVerified: true
  },
  {
    id: 'a2',
    employeeId: '2',
    date: new Date().toISOString().split('T')[0],
    clockInTime: new Date(new Date().setHours(8, 55, 0)).toISOString(),
    status: 'PRESENT',
    locationVerified: true
  }
];

export const LEAVES: LeaveRequest[] = [
  {
    id: 'l1',
    employeeId: '3',
    leaveType: 'CASUAL',
    startDate: '2026-01-20',
    endDate: '2026-01-22',
    isHalfDay: false,
    reason: 'Family function',
    status: 'APPROVED',
    approverId: '2',
    approvalDate: '2026-01-18'
  },
  {
    id: 'l2',
    employeeId: '4',
    leaveType: 'SICK',
    startDate: '2026-01-15',
    endDate: '2026-01-15',
    isHalfDay: false,
    reason: 'Fever',
    status: 'PENDING',
    approverId: '2'
  }
];

export const LEAVE_BALANCES: Record<string, LeaveBalance> = {
  '2': {
    employeeId: '2',
    casual: { total: 10, used: 1 },
    sick: { total: 12, used: 0 },
    earned: { total: 15, used: 2 },
    lop: { total: 0, used: 0 }
  },
  '3': {
    employeeId: '3',
    casual: { total: 10, used: 2 },
    sick: { total: 12, used: 1 },
    earned: { total: 15, used: 0 },
    lop: { total: 0, used: 0 }
  },
  '4': {
    employeeId: '4',
    casual: { total: 10, used: 0 },
    sick: { total: 12, used: 0 },
    earned: { total: 15, used: 0 },
    lop: { total: 0, used: 0 }
  }
};

export const NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: '3',
    message: 'Your leave from Jan 20-22 is APPROVED',
    type: 'SUCCESS',
    read: false,
    date: '2026-01-18T10:00:00Z'
  },
  {
    id: 'n2',
    userId: '2',
    message: 'New leave request from Sam Staff',
    type: 'INFO',
    read: false,
    date: '2026-01-15T09:00:00Z'
  }
];

// Mock Service Functions

export const MockService = {
  getUsers: () => Promise.resolve([...USERS]),
  getUserByEmail: (email: string) => Promise.resolve(USERS.find(u => u.email === email)),
  getAttendance: (date: string) => Promise.resolve(ATTENDANCE.filter(a => a.date === date)),
  getEmployeeAttendance: (employeeId: string) => Promise.resolve(ATTENDANCE.filter(a => a.employeeId === employeeId)),
  getLeaves: () => Promise.resolve([...LEAVES]),
  getEmployeeLeaves: (employeeId: string) => Promise.resolve(LEAVES.filter(l => l.employeeId === employeeId)),
  getLeaveBalance: (employeeId: string) => Promise.resolve(LEAVE_BALANCES[employeeId]),
  getNotifications: (userId: string) => Promise.resolve(NOTIFICATIONS.filter(n => n.userId === userId)),

  // Actions
  clockIn: (employeeId: string) => {
    // In a real app, this would update the backend
    console.log(`User ${employeeId} clocked in`);
    return Promise.resolve({ success: true, timestamp: new Date().toISOString() });
  },
  clockOut: (employeeId: string) => {
    console.log(`User ${employeeId} clocked out`);
    return Promise.resolve({ success: true, timestamp: new Date().toISOString() });
  },
  submitLeaveRequest: (request: Partial<LeaveRequest>) => {
    console.log('Leave requested', request);
    return Promise.resolve({ success: true, id: Math.random().toString() });
  }
};
