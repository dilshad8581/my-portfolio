import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      institution: "Amity University Jharkhand",
      degree: "B.Tech in Computer Science and Engineering",
      period: "2023 – 2027",
      grade: "GPA: 9.28/10.0",
      status: "current"
    },
    {
      institution: "ST. Xavier's Intermediate College Ranchi",
      degree: "I.Sc (Intermediate Science)",
      period: "2021 – 2023",
      grade: "MARKS: 89.6%"
    },
    {
      institution: "ST. John's High School Ranchi",
      degree: "Secondary Education",
      period: "2020 – 2021",
      grade: "MARKS: 94.6%"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
            <p className="text-lg text-gray-600">My academic journey and achievements</p>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
                  edu.status === 'current' ? 'border-l-4 border-blue-600' : ''
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <GraduationCap className="text-blue-600 mr-3" size={24} />
                      <h3 className="text-xl font-bold text-gray-900">
                        {edu.institution}
                      </h3>
                      {edu.status === 'current' && (
                        <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-lg text-gray-700 mb-2">{edu.degree}</p>
                    <div className="flex items-center text-gray-600 mb-2">
                      <Calendar className="mr-2" size={16} />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:text-right">
                    <div className="flex items-center md:justify-end">
                      <Award className="text-teal-600 mr-2" size={20} />
                      <span className="text-lg font-semibold text-teal-600">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;