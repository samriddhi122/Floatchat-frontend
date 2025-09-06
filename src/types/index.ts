export interface User {
  id: string;
  name: string;
  email: string;
  role: 'researcher' | 'coastal' | 'policy' | 'educator' | 'student';
  avatar?: string;
  location?: string;
  interests?: string[];
}

export interface ArgoFloat {
  id: string;
  lat: number;
  lng: number;
  temperature: number;
  salinity: number;
  depth: number;
  status: 'active' | 'inactive' | 'maintenance';
  lastUpdate: string;
}

export interface OceanData {
  timestamp: string;
  temperature: number;
  salinity: number;
  depth: number;
  location: {
    lat: number;
    lng: number;
  };
  floatId: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  hasChart?: boolean;
  hasMap?: boolean;
  chartData?: any;
  mapData?: any;
}

export interface Alert {
  id: string;
  type: 'temperature' | 'pollution' | 'weather' | 'anomaly';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  location: string;
  timestamp: string;
  isRead: boolean;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: User;
  category: string;
  replies: number;
  views: number;
  timestamp: string;
  tags: string[];
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
  videoUrl?: string;
  completed?: boolean;
}