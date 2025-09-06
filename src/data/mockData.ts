import { ArgoFloat, OceanData, Alert, ForumPost, Tutorial, User } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Dr. Sarah Ocean',
  email: 'sarah@oceandata.org',
  role: 'researcher',
  location: 'Pacific Research Station',
  interests: ['Temperature Analysis', 'Climate Change', 'Marine Biology']
};

export const mockArgoFloats: ArgoFloat[] = [
  {
    id: 'ARGO-001',
    lat: 35.6762,
    lng: -120.6795,
    temperature: 18.5,
    salinity: 34.2,
    depth: 1000,
    status: 'active',
    lastUpdate: '2025-01-08T10:30:00Z'
  },
  {
    id: 'ARGO-002',
    lat: 40.7128,
    lng: -74.0060,
    temperature: 12.3,
    salinity: 35.1,
    depth: 800,
    status: 'active',
    lastUpdate: '2025-01-08T11:15:00Z'
  },
  {
    id: 'ARGO-003',
    lat: 25.7617,
    lng: -80.1918,
    temperature: 24.8,
    salinity: 36.5,
    depth: 1200,
    status: 'maintenance',
    lastUpdate: '2025-01-07T08:45:00Z'
  }
];

export const mockOceanData: OceanData[] = [
  {
    timestamp: '2025-01-01T00:00:00Z',
    temperature: 18.2,
    salinity: 34.1,
    depth: 1000,
    location: { lat: 35.6762, lng: -120.6795 },
    floatId: 'ARGO-001'
  },
  {
    timestamp: '2025-01-02T00:00:00Z',
    temperature: 18.5,
    salinity: 34.2,
    depth: 1000,
    location: { lat: 35.6762, lng: -120.6795 },
    floatId: 'ARGO-001'
  },
  // Add more mock data points...
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'temperature',
    severity: 'high',
    title: 'Temperature Anomaly Detected',
    description: 'Unusual temperature spike detected in Pacific region',
    location: 'Pacific Ocean, 35.6°N 120.7°W',
    timestamp: '2025-01-08T09:15:00Z',
    isRead: false
  },
  {
    id: '2',
    type: 'pollution',
    severity: 'medium',
    title: 'Water Quality Alert',
    description: 'Elevated chemical levels detected near coastal area',
    location: 'Atlantic Coast, 40.7°N 74.0°W',
    timestamp: '2025-01-07T14:30:00Z',
    isRead: true
  }
];

export const mockForumPosts: ForumPost[] = [
  {
    id: '1',
    title: 'Understanding ARGO Float Temperature Calibration',
    content: 'I\'ve been analyzing temperature data from ARGO floats and noticed some calibration issues...',
    author: mockUser,
    category: 'Technical Discussion',
    replies: 12,
    views: 156,
    timestamp: '2025-01-07T10:00:00Z',
    tags: ['ARGO', 'Temperature', 'Calibration']
  },
  {
    id: '2',
    title: 'Coastal Impact Assessment Tools',
    content: 'Looking for recommendations on tools for assessing coastal impacts from ocean data...',
    author: { ...mockUser, name: 'Maria Coastal', role: 'policy' },
    category: 'Policy & Management',
    replies: 8,
    views: 94,
    timestamp: '2025-01-06T15:45:00Z',
    tags: ['Coastal', 'Policy', 'Tools']
  }
];

export const mockTutorials: Tutorial[] = [
  {
    id: '1',
    title: 'Introduction to ARGO Float Data',
    description: 'Learn the basics of ARGO float technology and data interpretation',
    category: 'Fundamentals',
    duration: '15 min',
    difficulty: 'beginner',
    thumbnail: 'https://images.pexels.com/photos/1266810/pexels-photo-1266810.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    title: 'Advanced Ocean Temperature Analysis',
    description: 'Deep dive into temperature trend analysis and anomaly detection',
    category: 'Data Analysis',
    duration: '45 min',
    difficulty: 'advanced',
    thumbnail: 'https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];