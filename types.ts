
export type EmployeeStatus = 'Active' | 'Resigned' | 'Pending';

export interface Employee {
  rowId: number;
  fullName: string;
  fatherName: string;
  grandfatherName: string;
  employeeId: string;
  age: string;
  dob: string;
  position: string;
  department: string;
  phone: string;
  tazkiraNo: string;
  tinNo: string;
  dutyStation: string;
  education: string;
  emergencyContactPhone: string;
  email: string;
  province: string;
  address: string;
  passportNo: string;
  drivingLicenseNo: string;
  password: string;
  photoUrl: string;
  pdfUrl: string;
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  status: EmployeeStatus; // Internal field for filtering
}

export type SortConfig = {
  key: keyof Employee;
  direction: 'ascending' | 'descending';
} | null;