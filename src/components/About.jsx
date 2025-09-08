import React from 'react';
import { Code, Database, Globe } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code className="text-blue-600" size={24} />,
      title: "Full Stack Development",
      description: "MERN Stack expertise with modern web technologies"
    },
    {
      icon: <Database className="text-teal-600" size={24} />,
      title: "Data Structures & Algorithms",
      description: "Strong foundation in DSA and problem-solving"
    },
    // {
    //   icon: <Globe className="text-purple-600" size={24} />,
    //   title: "Open Source Contributor",
    //   description: "Active GitHub contributor with multiple projects"
    // }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">About Me</h2>
          <p className="text-lg text-gray-600 mb-12 leading-relaxed">
            I'm a passionate Computer Science student at Amity University Jharkhand with a strong foundation in 
            full-stack web development. Currently pursuing my B.Tech with a GPA of 9.28/10.0, I specialize in 
            MERN stack development and have hands-on experience building production-ready web applications. 
            I'm enthusiastic about creating user-friendly solutions .
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div 
                key={index}
                className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;