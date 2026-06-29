export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  location: string;
  status: 'Active' | 'Inactive';
  joinDate: string;
  skillScore: number; // 0 to 100
  isNewHire: boolean; // Hired recently (for hiring rate)
  avatar: string; // URL or initials
}

export type Department = 'Engineering' | 'Product' | 'Design' | 'Sales' | 'Marketing' | 'HR' | 'Finance';
export type Location = 'San Francisco' | 'New York' | 'London' | 'Tokyo' | 'Berlin';
export type Status = 'Active' | 'Inactive';
