import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Download, Map, BarChart3, Mic, MicOff } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { ChatMessage } from '../../types';

const ChatBot: React.FC = () => {
  const { isChatOpen, setIsChatOpen, chatMessages, setChatMessages } = useApp();
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateMockResponse = (message: string): ChatMessage => {
    const hasTemperature = message.toLowerCase().includes('temperature');
    const hasSalinity = message.toLowerCase().includes('salinity');
    const hasLocation = message.toLowerCase().includes('location') || message.toLowerCase().includes('map');
    
    let response = '';
    let hasChart = false;
    let hasMap = false;
    let chartData = null;
    let mapData = null;

    if (hasTemperature) {
      response = 'I found temperature data for the requested region. The current average temperature is 18.5°C with a recent warming trend of +0.3°C over the past month.';
      hasChart = true;
      chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Temperature (°C)',
          data: [17.8, 18.1, 18.3, 18.5, 18.7, 18.5],
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
        }]
      };
    }

    if (hasSalinity) {
      response += response ? ' Additionally, ' : '';
      response += 'Salinity levels are within normal ranges at 34.2 PSU, showing stable conditions over the monitoring period.';
    }

    if (hasLocation) {
      hasMap = true;
      mapData = {
        center: [35.6762, -120.6795],
        floats: [
          { id: 'ARGO-001', lat: 35.6762, lng: -120.6795, temp: 18.5 },
          { id: 'ARGO-002', lat: 36.1234, lng: -121.2345, temp: 17.8 }
        ]
      };
    }

    if (!hasTemperature && !hasSalinity && !hasLocation) {
      response = 'I can help you explore ocean data! Try asking about temperature trends, salinity levels, or ARGO float locations. You can also request specific regions like "Pacific Coast" or "Atlantic Ocean".';
    }

    return {
      id: Date.now().toString(),
      content: response,
      isUser: false,
      timestamp: new Date(),
      hasChart,
      hasMap,
      chartData,
      mapData
    };
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setChatMessages([...chatMessages, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const botResponse = generateMockResponse(inputMessage);
      setChatMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1000);
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    // Voice recognition implementation would go here
  };

  const handleDownloadChart = (chartData: any) => {
    // Chart download implementation
    console.log('Downloading chart:', chartData);
  };

  if (!isChatOpen) {
    return (
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 z-50"
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col z-50">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-t-lg flex justify-between items-center">
        <div>
          <h3 className="font-semibold">Ocean Data Assistant</h3>
          <p className="text-xs opacity-90">Ask about ARGO float data</p>
        </div>
        <button
          onClick={() => setIsChatOpen(false)}
          className="text-white hover:bg-blue-800 p-1 rounded transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            <MessageCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-sm">Welcome! Ask me about ocean data, ARGO floats, or specific locations.</p>
            <div className="mt-4 space-y-2">
              <button
                onClick={() => setInputMessage('Show me temperature trends in the Pacific')}
                className="block w-full text-left p-2 text-xs bg-blue-50 hover:bg-blue-100 rounded transition-colors"
              >
                Show me temperature trends in the Pacific
              </button>
              <button
                onClick={() => setInputMessage('Where are the active ARGO floats?')}
                className="block w-full text-left p-2 text-xs bg-blue-50 hover:bg-blue-100 rounded transition-colors"
              >
                Where are the active ARGO floats?
              </button>
            </div>
          </div>
        )}

        {chatMessages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs p-3 rounded-lg ${
                message.isUser
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              
              {message.hasChart && (
                <div className="mt-3 p-2 bg-white rounded border">
                  <div className="flex items-center justify-between mb-2">
                    <BarChart3 className="h-4 w-4 text-blue-600" />
                    <button
                      onClick={() => handleDownloadChart(message.chartData)}
                      className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </button>
                  </div>
                  <div className="h-24 bg-gradient-to-r from-blue-100 to-cyan-100 rounded flex items-center justify-center">
                    <span className="text-xs text-gray-600">Temperature Chart</span>
                  </div>
                </div>
              )}

              {message.hasMap && (
                <div className="mt-3 p-2 bg-white rounded border">
                  <div className="flex items-center justify-between mb-2">
                    <Map className="h-4 w-4 text-green-600" />
                    <span className="text-xs text-gray-600">ARGO Float Locations</span>
                  </div>
                  <div className="h-24 bg-gradient-to-r from-green-100 to-blue-100 rounded flex items-center justify-center">
                    <span className="text-xs text-gray-600">Interactive Map</span>
                  </div>
                </div>
              )}

              <p className="text-xs opacity-70 mt-2">
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-800 p-3 rounded-lg max-w-xs">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <button
            onClick={handleVoiceToggle}
            className={`p-2 rounded-lg transition-colors ${
              isListening 
                ? 'bg-red-100 text-red-600' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about ocean data..."
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;