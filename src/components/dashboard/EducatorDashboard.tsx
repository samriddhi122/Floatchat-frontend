import React from 'react';
import { BookOpen, Users, Play, Award, Calendar, Download, Star, Clock } from 'lucide-react';

const EducatorDashboard: React.FC = () => {
  const courseProgress = [
    {
      title: 'Ocean Basics for Beginners',
      students: 45,
      completed: 38,
      avgScore: 87,
      nextDeadline: '2025-01-15'
    },
    {
      title: 'Climate Change and Oceans',
      students: 32,
      completed: 25,
      avgScore: 92,
      nextDeadline: '2025-01-20'
    },
    {
      title: 'Marine Data Analysis',
      students: 28,
      completed: 15,
      avgScore: 78,
      nextDeadline: '2025-01-25'
    }
  ];

  const resources = [
    {
      title: 'ARGO Float Simulation Tool',
      type: 'Interactive Widget',
      difficulty: 'Intermediate',
      duration: '30 min',
      downloads: 234,
      rating: 4.8
    },
    {
      title: 'Ocean Temperature Lab Activity',
      type: 'Lab Exercise',
      difficulty: 'Beginner',
      duration: '45 min',
      downloads: 187,
      rating: 4.6
    },
    {
      title: 'Climate Data Visualization Workshop',
      type: 'Workshop Guide',
      difficulty: 'Advanced',
      duration: '90 min',
      downloads: 156,
      rating: 4.9
    }
  ];

  const upcomingEvents = [
    {
      title: 'Ocean Literacy Webinar',
      date: '2025-01-12',
      time: '2:00 PM EST',
      participants: 150,
      type: 'webinar'
    },
    {
      title: 'Educator Workshop: Data Interpretation',
      date: '2025-01-18',
      time: '10:00 AM EST',
      participants: 75,
      type: 'workshop'
    },
    {
      title: 'Student Science Fair: Ocean Projects',
      date: '2025-01-25',
      time: '9:00 AM EST',
      participants: 200,
      type: 'event'
    }
  ];

  const studentActivity = [
    { week: 'Week 1', engagement: 85, submissions: 42 },
    { week: 'Week 2', engagement: 78, submissions: 38 },
    { week: 'Week 3', engagement: 92, submissions: 45 },
    { week: 'Week 4', engagement: 88, submissions: 41 }
  ];

  return (
    <div className="space-y-8">
      {/* Course Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {courseProgress.map((course, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">{course.title}</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Students</span>
                <span className="font-medium">{course.students}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Completed</span>
                <span className="font-medium text-green-600">{course.completed}/{course.students}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${(course.completed / course.students) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Avg Score</span>
                <span className="font-medium text-blue-600">{course.avgScore}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Next Deadline</span>
                <span className="font-medium">{course.nextDeadline}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Educational Resources */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <BookOpen className="h-5 w-5 mr-2" />
            Educational Resources
          </h3>
          <div className="space-y-4">
            {resources.map((resource, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900">{resource.title}</h4>
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm ml-1">{resource.rating}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                  <span>{resource.type}</span>
                  <span>{resource.difficulty}</span>
                  <span className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {resource.duration}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">{resource.downloads} downloads</span>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
                    <Download className="h-3 w-3 mr-1" />
                    Use Resource
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Upcoming Events
          </h3>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900">{event.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    event.type === 'webinar' ? 'bg-blue-100 text-blue-800' :
                    event.type === 'workshop' ? 'bg-green-100 text-green-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {event.type}
                  </span>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{event.date} at {event.time}</p>
                  <p>{event.participants} registered participants</p>
                </div>
                <button className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Student Engagement Analytics */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Users className="h-5 w-5 mr-2" />
          Student Engagement Analytics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {studentActivity.map((activity, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">{activity.week}</h4>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Engagement</span>
                    <span>{activity.engagement}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${activity.engagement}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {activity.submissions} submissions
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Learning Tools */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Interactive Learning Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="font-medium text-gray-900 mb-2">Virtual Ocean Explorer</h4>
            <p className="text-sm text-gray-600 mb-4">Interactive 3D ocean environment for students</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
              Launch Tool
            </button>
          </div>

          <div className="bg-white rounded-lg p-6 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="font-medium text-gray-900 mb-2">Ocean Quiz Generator</h4>
            <p className="text-sm text-gray-600 mb-4">Create custom quizzes with real ARGO data</p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
              Create Quiz
            </button>
          </div>

          <div className="bg-white rounded-lg p-6 text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="font-medium text-gray-900 mb-2">Lesson Plan Builder</h4>
            <p className="text-sm text-gray-600 mb-4">AI-assisted lesson planning with ocean data</p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
              Build Lesson
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducatorDashboard;