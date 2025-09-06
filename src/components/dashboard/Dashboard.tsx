import React, { useState } from 'react';
import { BarChart3, Users, BookOpen, AlertTriangle, TrendingUp, Globe, Thermometer, Droplets } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import ResearcherDashboard from './ResearcherDashboard';
import CoastalDashboard from './CoastalDashboard';
import PolicyDashboard from './PolicyDashboard';
import EducatorDashboard from './EducatorDashboard';

const Dashboard: React.FC = () => {
  const { user } = useApp();
  const [selectedView, setSelectedView] = useState<string>(user.role);

  const roleViews = [
    { id: 'researcher', label: 'Researcher', icon: BarChart3, color: 'bg-blue-600' },
    { id: 'coastal', label: 'Coastal Community', icon: Globe, color: 'bg-cyan-600' },
    { id: 'policy', label: 'Policy Maker', icon: AlertTriangle, color: 'bg-green-600' },
    { id: 'educator', label: 'Educator', icon: BookOpen, color: 'bg-purple-600' }
  ];

  const quickStats = [
    {
      title: 'Active ARGO Floats',
      value: '3,847',
      change: '+12 this week',
      icon: Globe,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Data Points Today',
      value: '156K',
      change: '+5.2%',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Average Temperature',
      value: '18.5°C',
      change: '+0.3°C',
      icon: Thermometer,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Salinity Index',
      value: '34.2 PSU',
      change: 'Stable',
      icon: Droplets,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100'
    }
  ];

  const renderDashboard = () => {
    switch (selectedView) {
      case 'researcher':
        return <ResearcherDashboard />;
      case 'coastal':
        return <CoastalDashboard />;
      case 'policy':
        return <PolicyDashboard />;
      case 'educator':
        return <EducatorDashboard />;
      default:
        return <ResearcherDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}
          </h1>
          <p className="text-gray-600">
            Here's your personalized ocean data dashboard
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <IconComponent className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Role Selection */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Dashboard View</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {roleViews.map((view) => {
              const IconComponent = view.icon;
              return (
                <button
                  key={view.id}
                  onClick={() => setSelectedView(view.id)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedView === view.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className={`${view.color} w-8 h-8 rounded-lg flex items-center justify-center mb-3 mx-auto`}>
                    <IconComponent className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">{view.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Role-Specific Dashboard */}
        {renderDashboard()}
      </div>
    </div>
  );
};

export default Dashboard;