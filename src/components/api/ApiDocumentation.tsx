import React, { useState } from 'react';
import { Code, Copy, Key, Download, ExternalLink, CheckCircle, Book, Terminal, Zap } from 'lucide-react';

const ApiDocumentation: React.FC = () => {
  const [activeEndpoint, setActiveEndpoint] = useState('floats');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const endpoints = [
    {
      id: 'floats',
      name: 'ARGO Floats',
      method: 'GET',
      path: '/api/v1/floats',
      description: 'Retrieve ARGO float locations and status'
    },
    {
      id: 'data',
      name: 'Ocean Data',
      method: 'GET',
      path: '/api/v1/data',
      description: 'Access oceanographic measurements'
    },
    {
      id: 'alerts',
      name: 'Alerts',
      method: 'GET',
      path: '/api/v1/alerts',
      description: 'Get real-time ocean alerts'
    },
    {
      id: 'search',
      name: 'Search',
      method: 'POST',
      path: '/api/v1/search',
      description: 'Query data with custom parameters'
    }
  ];

  const codeExamples = {
    floats: {
      javascript: `// Fetch ARGO float data
const response = await fetch('https://api.oceandata.org/v1/floats', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});
const floats = await response.json();
console.log(floats);`,
      python: `import requests

# Fetch ARGO float data
headers = {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
}

response = requests.get('https://api.oceandata.org/v1/floats', headers=headers)
floats = response.json()
print(floats)`,
      curl: `curl -X GET "https://api.oceandata.org/v1/floats" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`
    },
    data: {
      javascript: `// Get ocean data with parameters
const params = new URLSearchParams({
  lat: '35.6762',
  lng: '-120.6795',
  start_date: '2025-01-01',
  end_date: '2025-01-08'
});

const response = await fetch(\`https://api.oceandata.org/v1/data?\${params}\`, {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  }
});
const data = await response.json();`,
      python: `import requests

# Get ocean data with parameters
params = {
    'lat': 35.6762,
    'lng': -120.6795,
    'start_date': '2025-01-01',
    'end_date': '2025-01-08'
}

headers = {'Authorization': 'Bearer YOUR_API_KEY'}
response = requests.get('https://api.oceandata.org/v1/data', 
                       params=params, headers=headers)
data = response.json()`,
      curl: `curl -X GET "https://api.oceandata.org/v1/data?lat=35.6762&lng=-120.6795&start_date=2025-01-01&end_date=2025-01-08" \\
  -H "Authorization: Bearer YOUR_API_KEY"`
    }
  };

  const copyToClipboard = (code: string, type: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(type);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const features = [
    {
      icon: Zap,
      title: 'Real-time Data',
      description: 'Access live ARGO float measurements and ocean conditions'
    },
    {
      icon: Book,
      title: 'Comprehensive Docs',
      description: 'Detailed documentation with examples in multiple languages'
    },
    {
      icon: Terminal,
      title: 'RESTful API',
      description: 'Clean, intuitive REST endpoints with JSON responses'
    },
    {
      icon: Key,
      title: 'Secure Access',
      description: 'API key authentication with rate limiting and monitoring'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            OceanData API
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Integrate real-time ocean data into your applications with our powerful, 
            easy-to-use REST API
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                <IconComponent className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* API Key Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Get Your API Key</h2>
              <p className="text-blue-100">
                Sign up for free and start accessing ocean data immediately
              </p>
            </div>
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2">
              <Key className="h-4 w-4" />
              <span>Generate API Key</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">API Endpoints</h3>
              <nav className="space-y-2">
                {endpoints.map((endpoint) => (
                  <button
                    key={endpoint.id}
                    onClick={() => setActiveEndpoint(endpoint.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeEndpoint === endpoint.id
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{endpoint.name}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {endpoint.method}
                      </span>
                    </div>
                  </button>
                ))}
              </nav>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center text-blue-600 hover:text-blue-800 text-sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  API Status
                </a>
                <a href="#" className="flex items-center text-blue-600 hover:text-blue-800 text-sm">
                  <Download className="h-4 w-4 mr-2" />
                  OpenAPI Spec
                </a>
                <a href="#" className="flex items-center text-blue-600 hover:text-blue-800 text-sm">
                  <Code className="h-4 w-4 mr-2" />
                  SDK Downloads
                </a>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Endpoint Header */}
              <div className="border-b border-gray-200 p-6">
                {(() => {
                  const endpoint = endpoints.find(e => e.id === activeEndpoint);
                  return (
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-3 py-1 rounded text-sm font-medium ${
                          endpoint?.method === 'GET' ? 'bg-green-100 text-green-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {endpoint?.method}
                        </span>
                        <code className="text-lg font-mono text-gray-900">
                          {endpoint?.path}
                        </code>
                      </div>
                      <p className="text-gray-600">{endpoint?.description}</p>
                    </div>
                  );
                })()}
              </div>

              {/* Code Examples */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Code Examples</h3>
                
                {/* Language Tabs */}
                <div className="flex space-x-1 mb-4 bg-gray-100 p-1 rounded-lg">
                  {['javascript', 'python', 'curl'].map((lang) => (
                    <button
                      key={lang}
                      className="flex-1 py-2 px-3 text-sm font-medium rounded-md text-gray-600 hover:text-gray-900 hover:bg-white transition-colors"
                    >
                      {lang.charAt(0).toUpperCase() + lang.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Code Block */}
                <div className="relative">
                  <div className="bg-gray-900 rounded-lg p-4">
                    <pre className="text-green-400 text-sm overflow-x-auto">
                      <code>
                        {codeExamples[activeEndpoint as keyof typeof codeExamples]?.javascript || '// Code example coming soon...'}
                      </code>
                    </pre>
                  </div>
                  <button
                    onClick={() => copyToClipboard(
                      codeExamples[activeEndpoint as keyof typeof codeExamples]?.javascript || '',
                      'javascript'
                    )}
                    className="absolute top-2 right-2 bg-gray-800 hover:bg-gray-700 text-gray-300 p-2 rounded transition-colors"
                  >
                    {copiedCode === 'javascript' ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Response Example */}
              <div className="border-t border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Example Response</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <pre className="text-sm text-gray-700 overflow-x-auto">
                    <code>
{`{
  "status": "success",
  "data": [
    {
      "id": "ARGO-001",
      "latitude": 35.6762,
      "longitude": -120.6795,
      "temperature": 18.5,
      "salinity": 34.2,
      "depth": 1000,
      "status": "active",
      "last_update": "2025-01-08T10:30:00Z"
    }
  ],
  "metadata": {
    "count": 1,
    "page": 1,
    "total_pages": 1
  }
}`}
                    </code>
                  </pre>
                </div>
              </div>

              {/* Parameters */}
              <div className="border-t border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Parameters</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-2 font-medium text-gray-900">Parameter</th>
                        <th className="text-left py-2 font-medium text-gray-900">Type</th>
                        <th className="text-left py-2 font-medium text-gray-900">Required</th>
                        <th className="text-left py-2 font-medium text-gray-900">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-mono text-blue-600">lat</td>
                        <td className="py-2 text-gray-600">number</td>
                        <td className="py-2 text-gray-600">No</td>
                        <td className="py-2 text-gray-600">Latitude coordinate for filtering</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-mono text-blue-600">lng</td>
                        <td className="py-2 text-gray-600">number</td>
                        <td className="py-2 text-gray-600">No</td>
                        <td className="py-2 text-gray-600">Longitude coordinate for filtering</td>
                      </tr>
                      <tr className="border-b border-gray-100">
                        <td className="py-2 font-mono text-blue-600">status</td>
                        <td className="py-2 text-gray-600">string</td>
                        <td className="py-2 text-gray-600">No</td>
                        <td className="py-2 text-gray-600">Filter by float status (active, inactive, maintenance)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rate Limits */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Rate Limits & Authentication</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Rate Limits</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• <strong>Free Tier:</strong> 1,000 requests per hour</li>
                <li>• <strong>Pro Tier:</strong> 10,000 requests per hour</li>
                <li>• <strong>Enterprise:</strong> Unlimited requests</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Authentication</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Include API key in Authorization header</li>
                <li>• Format: <code className="bg-gray-100 px-1 rounded">Bearer YOUR_API_KEY</code></li>
                <li>• Keys can be managed in your dashboard</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiDocumentation;