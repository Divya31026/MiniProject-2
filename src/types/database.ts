export interface Department {
  id: string;
  name: string;
  code: string;
  about: string;
  vision: string;
  mission: string;
  peo: string;
  po: string;
  pso: string;
  facilities: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface DepartmentDetails {
  id: string;
  department_id: string;
  head_of_department: string;
  hod_designation: string;
  total_intake: number;
  phd_scholars: string;
  established_year: number;
  created_at: string;
  updated_at: string;
}

export interface Faculty {
  id: string;
  department_id: string;
  name: string;
  designation: string;
  email: string;
  phone: string;
  specialization: string;
  photo_url: string;
  qualifications: string;
  experience_years: number;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
