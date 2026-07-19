export type Language = 'kh' | 'en';

export type UserRole = 'teacher' | 'director' | 'provider' | 'guest';

export interface Course {
  id: string;
  titleKh: string;
  titleEn: string;
  descriptionKh: string;
  descriptionEn: string;
  providerId: string;
  providerNameKh: string;
  providerNameEn: string;
  points: number;
  hours: number;
  category: 'pedagogy' | 'ict' | 'leadership' | 'stem' | 'general';
  mode: 'online' | 'blended' | 'in-person';
  imageBg: string; // Gradient color or pattern info
  date: string;
  registeredCount: number;
  levelKh: string;
  levelEn: string;
}

export interface Provider {
  id: string;
  nameKh: string;
  nameEn: string;
  logoChar: string; // First character for avatar
  logoBg: string; // Tailwind background color
  descriptionKh: string;
  descriptionEn: string;
  coursesCount: number;
  approvedDate: string;
  email: string;
  type: 'ministry' | 'university' | 'ngo' | 'international';
}

export interface TeacherProfile {
  id: string;
  nameKh: string;
  nameEn: string;
  teacherId: string;
  schoolKh: string;
  schoolEn: string;
  provinceKh: string;
  provinceEn: string;
  pointsEarned: number;
  pointsGoal: number;
  registeredCourses: {
    courseId: string;
    progress: number;
    enrolledDate: string;
    certificateEarned: boolean;
  }[];
  learningLog: {
    id: string;
    activityNameKh: string;
    activityNameEn: string;
    typeKh: string;
    typeEn: string;
    hours: number;
    points: number;
    date: string;
    isApproved: boolean;
    certificateUrl?: string;
  }[];
}

export interface ResourceDocument {
  id: string;
  titleKh: string;
  titleEn: string;
  categoryKh: string;
  categoryEn: string;
  publishDate: string;
  size: string;
  format: string;
  url: string;
}
