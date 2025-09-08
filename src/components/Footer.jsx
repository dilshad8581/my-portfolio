import React from 'react';
import { Heart, Code } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span>Made with</span>
            <Heart className="text-red-500" size={16} fill="currentColor" />
            <span>and</span>
            <Code className="text-blue-400" size={16} />
            <span>by Md Dilshad</span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Md Dilshad. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with React, Tailwind CSS, and passion for web development
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;