import React from 'react';
import { Download, Filter, Search, BarChart3, Map, Database, TrendingUp } from 'lucide-react';

const ResearcherDashboard: React.FC = () => {
  const datasets = [
    {
      name: 'Pacific Temperature Array',
      region: 'North Pacific',
      floats: 156,
      lastUpdate: '2 hours ago',
      status: 'active'
    },
    {
      name: 'Atlantic Salinity Study',
      region: 'North Atlantic',
      floats: 89,
      lastUpdate: '4 hours ago',
      status: 'active'
    },
    {
      name: 'Arctic Monitoring Network',
      region: 'Arctic Ocean',
      floats: 34,
      lastUpdate: '1 day ago',
      status: 'maintenance'
    }
  ];

  const analysisTools = [
    {
      name: 'Temperature Trend Analysis',
      description: 'Advanced statistical analysis of temperature patterns',
      icon: TrendingUp,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      name: 'Salinity Correlation Matrix',
      description: 'Multi-variable correlation analysis',
      icon: BarChart3,
      color: 'bg-green-100 text-green-600'
    },
    {
      name: 'Spatial Distribution Maps',
      description: 'Geographic visualization tools',
      icon: Map,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      name: 'Data Export Tools',
      description: 'Export in multiple formats (CSV, NetCDF, JSON)',
      icon: Database,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search datasets, regions, or parameters..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Filter className="h-4 w-4" />
            <span>Advanced Filters</span>
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download className="h-4 w-4" />
            <span>Bulk Download</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Datasets */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Datasets</h3>
          <div className="space-y-4">
            {datasets.map((dataset, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900">{dataset.name}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    dataset.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {dataset.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{dataset.region}</p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{dataset.floats} floats</span>
                  <span>Updated {dataset.lastUpdate}</span>
                </div>
                <div className="mt-3 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-xs font-medium">
                    View Data
                  </button>
                  <button className="text-green-600 hover:text-green-800 text-xs font-medium">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Tools */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Analysis Tools</h3>
          <div className="space-y-4">
            {analysisTools.map((tool, index) => {
              const IconComponent = tool.icon;
              return (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${tool.color}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{tool.name}</h4>
                      <p className="text-sm text-gray-600">{tool.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-Powered Insights</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Anomaly Detection</h4>
            <p className="text-sm text-gray-600">
              Temperature spike detected in North Pacific (35.6°N, 120.7°W). 
              Correlation with El Niño patterns suggests monitoring required.
            </p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Research Suggestion</h4>
            <p className="text-sm text-gray-600">
              Based on recent data trends, consider investigating salinity changes 
              in the Arctic region for potential climate impact analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearcherDashboard;