import React from 'react';
import { FileText, TrendingDown, TrendingUp, AlertCircle, CheckCircle, Clock, Globe } from 'lucide-react';

const PolicyDashboard: React.FC = () => {
  const impactMetrics = [
    {
      title: 'Ocean Temperature Trend',
      value: '+0.8°C',
      period: 'Last decade',
      trend: 'up',
      severity: 'high',
      description: 'Average temperature increase across monitored regions'
    },
    {
      title: 'Acidification Rate',
      value: '-0.1 pH',
      period: 'Last 5 years',
      trend: 'down',
      severity: 'medium',
      description: 'Ocean pH levels continue to decline'
    },
    {
      title: 'Sea Level Change',
      value: '+3.2mm/year',
      period: 'Current rate',
      trend: 'up',
      severity: 'high',
      description: 'Global sea level rise acceleration'
    }
  ];

  const policyAlerts = [
    {
      id: 1,
      title: 'Marine Protected Area Compliance',
      region: 'Pacific Coast',
      status: 'action-required',
      priority: 'high',
      dueDate: '2025-02-15',
      description: 'Temperature anomalies detected in protected waters requiring assessment'
    },
    {
      id: 2,
      title: 'Pollution Threshold Exceeded',
      region: 'Atlantic Seaboard',
      status: 'monitoring',
      priority: 'medium',
      dueDate: '2025-01-20',
      description: 'Nutrient levels approaching regulatory limits'
    },
    {
      id: 3,
      title: 'Fisheries Impact Assessment',
      region: 'Gulf of Mexico',
      status: 'completed',
      priority: 'low',
      dueDate: '2025-01-10',
      description: 'Climate impact study completed, results available'
    }
  ];

  const reports = [
    {
      title: 'Climate Change Impact Assessment 2025',
      type: 'Annual Report',
      date: '2025-01-01',
      status: 'published',
      downloads: 1247
    },
    {
      title: 'Marine Biodiversity Status Update',
      type: 'Quarterly Report',
      date: '2024-12-31',
      status: 'published',
      downloads: 892
    },
    {
      title: 'Ocean Health Index - Regional Analysis',
      type: 'Special Report',
      date: '2024-12-15',
      status: 'draft',
      downloads: 0
    }
  ];

  return (
    <div className="space-y-8">
      {/* Impact Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {impactMetrics.map((metric, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900 text-sm">{metric.title}</h3>
              <div className={`p-2 rounded-lg ${
                metric.severity === 'high' ? 'bg-red-100' :
                metric.severity === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
              }`}>
                {metric.trend === 'up' ? (
                  <TrendingUp className={`h-4 w-4 ${
                    metric.severity === 'high' ? 'text-red-600' : 'text-green-600'
                  }`} />
                ) : (
                  <TrendingDown className={`h-4 w-4 ${
                    metric.severity === 'high' ? 'text-red-600' : 'text-blue-600'
                  }`} />
                )}
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
            <p className="text-sm text-gray-600 mb-2">{metric.period}</p>
            <p className="text-xs text-gray-500">{metric.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Policy Alerts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Policy Alerts & Actions</h3>
          <div className="space-y-4">
            {policyAlerts.map((alert) => (
              <div key={alert.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900 flex-1">{alert.title}</h4>
                  <div className="flex items-center space-x-2">
                    {alert.status === 'action-required' && (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    )}
                    {alert.status === 'monitoring' && (
                      <Clock className="h-4 w-4 text-yellow-500" />
                    )}
                    {alert.status === 'completed' && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      alert.priority === 'high' ? 'bg-red-100 text-red-800' :
                      alert.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {alert.priority}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{alert.region}</span>
                  <span>Due: {alert.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reports & Publications */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reports & Publications</h3>
          <div className="space-y-4">
            {reports.map((report, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">{report.title}</h4>
                    <p className="text-sm text-gray-600">{report.type}</p>
                  </div>
                  <FileText className="h-5 w-5 text-gray-400" />
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{report.date}</span>
                  <span className={`px-2 py-1 rounded-full ${
                    report.status === 'published' ? 'bg-green-100 text-green-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {report.status}
                  </span>
                </div>
                {report.status === 'published' && (
                  <p className="text-xs text-gray-500 mt-2">
                    {report.downloads} downloads
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Global Impact Map */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Globe className="h-5 w-5 mr-2" />
          Global Impact Zones
        </h3>
        <div className="h-80 bg-gradient-to-br from-blue-100 via-green-100 to-yellow-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Globe className="h-16 w-16 text-blue-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Interactive World Map</p>
            <p className="text-sm text-gray-500 mt-2">Showing climate impact zones and policy intervention areas</p>
            <div className="mt-4 flex justify-center space-x-4 text-xs">
              <span className="flex items-center"><div className="w-3 h-3 bg-red-400 rounded mr-1"></div>High Risk</span>
              <span className="flex items-center"><div className="w-3 h-3 bg-yellow-400 rounded mr-1"></div>Medium Risk</span>
              <span className="flex items-center"><div className="w-3 h-3 bg-green-400 rounded mr-1"></div>Low Risk</span>
            </div>
          </div>
        </div>
      </div>

      {/* Forecast & Projections */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Climate Projections & Policy Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Short-term (1-2 years)</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Strengthen coastal monitoring programs</li>
              <li>• Update marine protected area boundaries</li>
              <li>• Implement adaptive fisheries management</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Long-term (5-10 years)</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Develop climate resilience strategies</li>
              <li>• Establish carbon sequestration targets</li>
              <li>• Create international cooperation frameworks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolicyDashboard;