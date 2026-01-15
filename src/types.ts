
export type Role = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';

export type UserStatus = 'ACTIVE' | 'INACTIVE';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  designation?: string;
  department?: string;
  phone?: string;
  salary?: number;
  status: UserStatus;
  dateJoined?: string;
  reportsTo?: string; // Manager ID
}

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'ON_LEAVE' | 'HALF_DAY';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  clockInTime?: string; // ISO string or time string
  clockOutTime?: string;
  duration?: number; // hours?
  status: AttendanceStatus;
  locationVerified: boolean;
  remarks?: string;
}

export type LeaveType = 'CASUAL' | 'SICK' | 'EARNED' | 'LOP';
export type LeaveStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  isHalfDay: boolean;
  halfDayType?: 'AM' | 'PM';
  reason: string;
  status: LeaveStatus;
  approverId?: string;
  approvalDate?: string;
  comments?: string;
}

export interface LeaveBalance {
  employeeId: string;
  casual: { total: number; used: number };
  sick: { total: number; used: number };
  earned: { total: number; used: number };
  lop: { total: number; used: number }; // total usually 0 or infinite?
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'INFO' | 'WARNING' | 'SUCCESS' | 'ERROR';
  read: boolean;
  date: string;
}
