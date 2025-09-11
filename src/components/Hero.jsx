import React from 'react';
import { MapPin, Mail, Phone, Globe, Linkedin, Github } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white flex items-center">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Md Dilshad
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 animate-fade-in-delay">
              Full Stack Developer & Computer Science Student
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto animate-fade-in-delay-2"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12 text-left">
            <div className="space-y-4 animate-fade-in-delay-3">
              <div className="flex items-center space-x-3">
                <MapPin className="text-blue-300" size={20} />
                <span>Ranchi, Jharkhand</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-blue-300" size={20} />
                <a href="mailto:mddilshadansari.8271@gmail.com" className="hover:text-blue-300 transition-colors">
                  mddilshadansari.8271@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-blue-300" size={20} />
                <span>+91 6204125002</span>
              </div>
            </div>
            
            <div className="space-y-4 animate-fade-in-delay-4">
              <div className="flex items-center space-x-3">
                <Globe className="text-blue-300" size={20} />
                <a href="https://my-portfolio-three-lake-21.vercel.app/" className="hover:text-blue-300 transition-colors">
                  MyPortfolio.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Linkedin className="text-blue-300" size={20} />
                <a 
                  href="https://www.linkedin.com/in/mddilshad62/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-300 transition-colors"
                >
                  LinkedIn Profile
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Github className="text-blue-300" size={20} />
                <a 
                  href="https://github.com/dilshad8581" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-300 transition-colors"
                >
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-delay-5">
            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </button>
            <button 
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 transform hover:scale-105"
            >
              View Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;