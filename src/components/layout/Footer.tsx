import React from 'react';
import { Waves, Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Mission */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Waves className="h-8 w-8 text-cyan-400" />
              <span className="text-xl font-bold text-white">OceanData</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Simplifying ocean data for everyone. Making ARGO float data accessible 
              to researchers, communities, and decision-makers worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/dashboard" className="text-sm hover:text-cyan-400 transition-colors">Dashboard</a></li>
              <li><a href="/community" className="text-sm hover:text-cyan-400 transition-colors">Community</a></li>
              <li><a href="/tutorials" className="text-sm hover:text-cyan-400 transition-colors">Tutorials</a></li>
              <li><a href="/api" className="text-sm hover:text-cyan-400 transition-colors">API Documentation</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors">ARGO Float Network</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors">Ocean Literacy</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors">Research Papers</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors">Data Standards</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              Questions? Contact our support team at{' '}
              <a href="mailto:support@oceandata.org" className="text-cyan-400 hover:underline">
                support@oceandata.org
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2025 OceanData Platform. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;