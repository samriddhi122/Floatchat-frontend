import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, 
  BarChart3, 
  Users, 
  GraduationCap, 
  Bell,
  ArrowRight,
  Waves,
  Globe,
  TrendingUp,
  Shield
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const LandingPage: React.FC = () => {
  const { setIsChatOpen } = useApp();

  const quickAccessButtons = [
    {
      icon: MessageSquare,
      title: 'AI Assistant',
      description: 'Ask questions about ocean data',
      action: () => setIsChatOpen(true),
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      icon: BarChart3,
      title: 'Dashboard',
      description: 'View personalized data insights',
      link: '/dashboard',
      color: 'bg-cyan-600 hover:bg-cyan-700'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Connect with researchers',
      link: '/community',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      icon: GraduationCap,
      title: 'Learn',
      description: 'Ocean data tutorials',
      link: '/tutorials',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      icon: Bell,
      title: 'Alerts',
      description: 'Real-time notifications',
      link: '/alerts',
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ];

  const recentEvents = [
    {
      id: 1,
      title: 'Pacific Temperature Anomaly',
      description: 'Unusual warming pattern detected in North Pacific region',
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2025-01-08',
      severity: 'high'
    },
    {
      id: 2,
      title: 'New ARGO Float Deployment',
      description: '50 new floats deployed in Atlantic monitoring array',
      image: 'https://images.pexels.com/photos/1266810/pexels-photo-1266810.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2025-01-07',
      severity: 'info'
    },
    {
      id: 3,
      title: 'Coral Reef Health Update',
      description: 'Positive trends observed in Great Barrier Reef recovery',
      image: 'https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=400',
      date: '2025-01-06',
      severity: 'positive'
    }
  ];

  const features = [
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Access to worldwide ARGO float network data with real-time updates'
    },
    {
      icon: TrendingUp,
      title: 'AI-Powered Insights',
      description: 'Advanced analytics and pattern recognition for ocean data interpretation'
    },
    {
      icon: Shield,
      title: 'Reliable Data',
      description: 'Quality-controlled oceanographic data from trusted scientific sources'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Collaborative platform connecting researchers, educators, and communities'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <Waves className="h-16 w-16 text-cyan-300 animate-bounce" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Simplifying{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                Ocean Data
              </span>{' '}
              for Everyone
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
              Access and understand ARGO float data with AI-powered insights, 
              interactive visualizations, and a global community of ocean enthusiasts.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={() => setIsChatOpen(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Ask the AI Assistant
              </button>
              <Link
                to="/dashboard"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Explore Data
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Quick Access
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {quickAccessButtons.map((button, index) => {
              const IconComponent = button.icon;
              const content = (
                <div className={`${button.color} text-white p-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl cursor-pointer`}>
                  <IconComponent className="h-8 w-8 mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{button.title}</h3>
                  <p className="text-sm opacity-90">{button.description}</p>
                </div>
              );

              if (button.link) {
                return (
                  <Link key={index} to={button.link}>
                    {content}
                  </Link>
                );
              }

              return (
                <div key={index} onClick={button.action}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Events */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Recent Ocean Events & Discoveries
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    event.severity === 'high' ? 'bg-red-100 text-red-800' :
                    event.severity === 'positive' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {event.severity === 'high' ? 'Alert' : 
                     event.severity === 'positive' ? 'Good News' : 'Update'}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{event.date}</span>
                    <button className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium">
                      Learn More <ArrowRight className="h-4 w-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose OceanData?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Dive into Ocean Data?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of researchers, educators, and ocean enthusiasts worldwide.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/dashboard"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300"
            >
              Get Started
            </Link>
            <Link
              to="/tutorials"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Learn First
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;