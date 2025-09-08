import React from 'react';
import { Code, Database, Wrench, Brain } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="text-blue-600" size={24} />,
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "Python", level: 85 },
        { name: "Java", level: 80 },
        { name: "C++", level: 75 },
        { name: "SQL", level: 85 }
      ]
    },
    {
      title: "Web Development",
      icon: <Database className="text-teal-600" size={24} />,
      skills: [
        { name: "React", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "HTML/CSS", level: 95 },
        { name: "Bootstrap", level: 85 }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: <Wrench className="text-purple-600" size={24} />,
      skills: [
        { name: "Git", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Postman", level: 80 },
        { name: "Cloudinary", level: 75 }
      ]
    },
    {
      title: "Core Areas",
      icon: <Brain className="text-green-600" size={24} />,
      skills: [
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "Operating Systems", level: 80 },
        { name: "Database Management", level: 85 }
      ]
    }
  ];

  const libraries = ["Pandas", "NumPy"];
  const databases = ["MySQL", "MongoDB", "Oracle"];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
            <p className="text-lg text-gray-600">Technologies and tools I work with</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  {category.icon}
                  <h3 className="text-xl font-bold text-gray-900 ml-3">
                    {category.title}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700 font-medium">{skill.name}</span>
                        <span className="text-gray-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-600 to-teal-600 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Python Libraries</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {libraries.map((lib, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium hover:bg-blue-200 transition-colors"
                  >
                    {lib}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Databases</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {databases.map((db, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-teal-100 text-teal-800 rounded-full font-medium hover:bg-teal-200 transition-colors"
                  >
                    {db}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;