export interface User {
  _id: string;
  name: string;
  email: string;
  credits: number;
  role: 'user' | 'admin' | 'superadmin';
  skillsToTeach: { skillName: string; proficiency: string }[];
  skillsToLearn: string[];
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  category: string;
  instructor: {
    _id: string;
    name: string;
  };
  modules: {
    title: string;
    contentUrl: string;
  }[];
  enrolledStudents: string[]; // Array of User IDs
  cost: number;
  createdAt: string;
}

export interface DashboardData {
  enrolled: Course[];
  teaching: Course[];
  credits: number;
}