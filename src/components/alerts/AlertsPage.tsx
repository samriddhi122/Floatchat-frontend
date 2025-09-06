import React, { useState } from 'react';
import { Bell, Settings, MapPin, Thermometer, Droplets, Wind, AlertTriangle, CheckCircle, Clock, Filter } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const AlertsPage: React.FC = () => {
  const { alerts, setAlerts } = useApp();
  const [showSettings, setShowSettings] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);

  const alertTypes = [
    { id: 'temperature', label: 'Temperature Anomalies', icon: Thermometer, color: 'text-orange-600' },
    { id: 'pollution', label: 'Water Quality', icon: Droplets, color: 'text-blue-600' },
    { id: 'weather', label: 'Weather Events', icon: Wind, color: 'text-gray-600' },
    { id: 'anomaly', label: 'Data Anomalies', icon: AlertTriangle, color: 'text-red-600' }
  ];

  const severityColors = {
    critical: 'bg-red-50 border-red-200 text-red-800',
    high: 'bg-orange-50 border-orange-200 text-orange-800',
    medium: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    low: 'bg-green-50 border-green-200 text-green-800'
  };

  const markAsRead = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
  };

  const markAllAsRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, isRead: true })));
  };

  const unreadCount = alerts.filter(alert => !alert.isRead).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Alerts & Notifications
            </h1>
            <p className="text-gray-600">
              Stay informed about ocean conditions and data anomalies
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Mark all as read ({unreadCount})
              </button>
            )}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Alert Settings */}
            {showSettings && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Alert Preferences</h3>
                <div className="space-y-4">
                  {alertTypes.map((type) => {
                    const IconComponent = type.icon;
                    return (
                      <div key={type.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <IconComponent className={`h-4 w-4 ${type.color}`} />
                          <span className="text-sm font-medium text-gray-900">
                            {type.label}
                          </span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-3">Location Settings</h4>
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Add location..."
                      className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Pacific Coast, CA</span>
                      <button className="text-red-600 hover:text-red-800">Remove</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Alert Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Unread</span>
                  <span className="text-sm font-medium text-red-600">{unreadCount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Today</span>
                  <span className="text-sm font-medium">{alerts.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Critical</span>
                  <span className="text-sm font-medium text-red-600">
                    {alerts.filter(a => a.severity === 'critical').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">High Priority</span>
                  <span className="text-sm font-medium text-orange-600">
                    {alerts.filter(a => a.severity === 'high').length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filter Bar */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Filter className="h-4 w-4 text-gray-400" />
                  <select className="text-sm border-0 focus:ring-0 text-gray-700">
                    <option>All Alerts</option>
                    <option>Unread Only</option>
                    <option>High Priority</option>
                    <option>Today</option>
                  </select>
                </div>
                <div className="text-sm text-gray-500">
                  Showing {alerts.length} alerts
                </div>
              </div>
            </div>

            {/* Alerts List */}
            <div className="space-y-4">
              {alerts.map((alert) => {
                const alertType = alertTypes.find(type => type.id === alert.type);
                const IconComponent = alertType?.icon || AlertTriangle;
                
                return (
                  <div
                    key={alert.id}
                    className={`bg-white rounded-lg shadow-sm border-2 p-6 cursor-pointer transition-all ${
                      alert.isRead 
                        ? 'border-gray-200 opacity-75' 
                        : 'border-blue-200 hover:shadow-md'
                    } ${severityColors[alert.severity]}`}
                    onClick={() => {
                      setSelectedAlert(selectedAlert === alert.id ? null : alert.id);
                      if (!alert.isRead) markAsRead(alert.id);
                    }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-2 rounded-lg ${
                        alert.severity === 'critical' ? 'bg-red-100' :
                        alert.severity === 'high' ? 'bg-orange-100' :
                        alert.severity === 'medium' ? 'bg-yellow-100' :
                        'bg-green-100'
                      }`}>
                        <IconComponent className={`h-5 w-5 ${alertType?.color || 'text-red-600'}`} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {alert.title}
                          </h3>
                          <div className="flex items-center space-x-2">
                            {!alert.isRead && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            )}
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                              alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                              alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {alert.severity}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 mb-3">{alert.description}</p>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <MapPin className="h-3 w-3 mr-1" />
                              {alert.location}
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {alert.timestamp}
                            </div>
                          </div>
                          {alert.isRead && (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        
                        {selectedAlert === alert.id && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <h4 className="font-medium text-gray-900 mb-2">Recommended Actions:</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• Monitor conditions closely over the next 24 hours</li>
                              <li>• Review historical data for similar patterns</li>
                              <li>• Consider alerting relevant stakeholders</li>
                            </ul>
                            <div className="mt-4 flex space-x-3">
                              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                                View Data
                              </button>
                              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm transition-colors">
                                Share Alert
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsPage;