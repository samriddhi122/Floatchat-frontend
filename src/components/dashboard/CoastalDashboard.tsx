import React from 'react';
import { MapPin, Thermometer, Droplets, Wind, AlertTriangle, TrendingUp, Eye } from 'lucide-react';

const CoastalDashboard: React.FC = () => {
  const localConditions = {
    location: 'Monterey Bay, CA',
    temperature: '18.5°C',
    salinity: '34.2 PSU',
    currentSpeed: '1.2 m/s',
    waveHeight: '2.1 m',
    visibility: '15 km',
    lastUpdate: '15 minutes ago'
  };

  const alerts = [
    {
      type: 'weather',
      severity: 'medium',
      title: 'High Surf Warning',
      description: 'Waves up to 4-6 feet expected this weekend',
      time: '2 hours ago'
    },
    {
      type: 'pollution',
      severity: 'low',
      title: 'Water Quality Notice',
      description: 'Slightly elevated nutrient levels detected',
      time: '1 day ago'
    }
  ];

  const weeklyForecast = [
    { day: 'Mon', temp: 19, condition: 'Clear' },
    { day: 'Tue', temp: 20, condition: 'Partly Cloudy' },
    { day: 'Wed', temp: 18, condition: 'Overcast' },
    { day: 'Thu', temp: 17, condition: 'Light Rain' },
    { day: 'Fri', temp: 19, condition: 'Clear' },
    { day: 'Sat', temp: 21, condition: 'Sunny' },
    { day: 'Sun', temp: 20, condition: 'Partly Cloudy' }
  ];

  return (
    <div className="space-y-8">
      {/* Location Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-2">
          <MapPin className="h-5 w-5" />
          <h2 className="text-xl font-semibold">{localConditions.location}</h2>
        </div>
        <p className="opacity-90">Last updated {localConditions.lastUpdate}</p>
      </div>

      {/* Current Conditions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Water Temperature</h3>
            <Thermometer className="h-5 w-5 text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{localConditions.temperature}</p>
          <p className="text-sm text-green-600 mt-1">+0.3°C from yesterday</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Salinity</h3>
            <Droplets className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{localConditions.salinity}</p>
          <p className="text-sm text-gray-600 mt-1">Within normal range</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Current Speed</h3>
            <Wind className="h-5 w-5 text-cyan-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{localConditions.currentSpeed}</p>
          <p className="text-sm text-blue-600 mt-1">Moderate flow</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Alerts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 text-orange-500 mr-2" />
            Active Alerts
          </h3>
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div key={index} className={`border-l-4 pl-4 py-3 ${
                alert.severity === 'high' ? 'border-red-500 bg-red-50' :
                alert.severity === 'medium' ? 'border-orange-500 bg-orange-50' :
                'border-yellow-500 bg-yellow-50'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">{alert.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                  </div>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Forecast */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">7-Day Ocean Forecast</h3>
          <div className="space-y-3">
            {weeklyForecast.map((day, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                <span className="font-medium text-gray-900 w-12">{day.day}</span>
                <span className="text-sm text-gray-600 flex-1 text-center">{day.condition}</span>
                <span className="font-medium text-blue-600">{day.temp}°C</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Map Placeholder */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Local Ocean Conditions Map</h3>
        <div className="h-64 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Eye className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <p className="text-gray-600">Interactive map showing local ARGO floats</p>
            <p className="text-sm text-gray-500 mt-2">Real-time temperature and salinity data</p>
          </div>
        </div>
      </div>

      {/* Community Tips */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Tips</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Best Fishing Times</h4>
            <p className="text-sm text-gray-600">
              Current conditions suggest early morning hours will be optimal for fishing this week.
            </p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Beach Safety</h4>
            <p className="text-sm text-gray-600">
              High surf warning in effect. Use caution near the water and avoid swimming in rough conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoastalDashboard;