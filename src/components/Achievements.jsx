import React from 'react';
import { Trophy, Star, GitBranch, Award, BookOpen } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Users className="text-blue-600" size={24} />,
      title: "Core Team Member – College Tech Fest",
      description: "Played a key role in organizing and managing technical events, fostering collaboration and innovation among students.",
      category: "Leadership"
    },
    {
      icon: <Globe className="text-teal-600" size={24} />,
      title: "Full-Stack Travel Booking Website",
      description: "Successfully built and deployed a comprehensive travel booking platform using MERN stack with complete functionality.",
      category: "Development"
    },
    // {
    //   icon: <GitBranch className="text-purple-600" size={24} />,
    //   title: "Open Source Contributions",
    //   description: "Actively contributed to open-source projects on GitHub, focusing on bug fixes and feature implementations.",
    //   category: "Open Source"
    // },
    {
      icon: <BookOpen className="text-green-600" size={24} />,
      title: "Fundamentals of Object Oriented Programming ",
      description: "Achieved Elite NPTEL Certification in Fundamentals of Object Oriented Programming from IIT Roorkee with 95% score, ranking in the top 1",
      category: "Certification"
    },
      
       
    {
      icon: <Award className="text-orange-600" size={24} />,
      title: "Personal Portfolio Website",
      description: "Developed and deployed a professional portfolio website showcasing projects and skills, hosted on GitHub Pages.",
      category: "Development"
    }
  ];

  const categoryColors = {
    "Leadership": "bg-blue-100 text-blue-800",
    "Development": "bg-teal-100 text-teal-800",
    "Open Source": "bg-purple-100 text-purple-800",
    "Certification": "bg-green-100 text-green-800"
  };

  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Achievements</h2>
            <p className="text-lg text-gray-600">Recognition and milestones in my journey</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex justify-center mb-4">
                  {achievement.icon}
                </div>
                
                <div className="text-center mb-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${categoryColors[achievement.category]}`}>
                    {achievement.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                  {achievement.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed text-center">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl p-8 text-white">
              <Trophy className="mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-2">Academic Excellence</h3>
              <p className="text-lg opacity-90 mb-4">
                Maintaining a strong GPA of 9.28/10.0 throughout my B.Tech program
              </p>
              <div className="flex justify-center space-x-8 text-sm">
                <div>
                  <div className="text-2xl font-bold">9.28</div>
                  <div className="opacity-75">Current GPA</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">89.6%</div>
                  <div className="opacity-75">12th Grade</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">94.6%</div>
                  <div className="opacity-75">10th Grade</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Add missing imports at the top
import { Users, Globe } from 'lucide-react';

export default Achievements;