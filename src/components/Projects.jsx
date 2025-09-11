import React from 'react';
import { ExternalLink, Github, Calendar, Users, Database, Globe } from 'lucide-react';
import { assets } from '../assets/assets';
const Projects = () => {
  const projects = [
    {
      title: "Travel Booking Website (Wanderlust)",
      description: "A comprehensive travel booking platform that allows users to explore destinations and book hotels online. Features user authentication, CRUD operations, and responsive design.",
      image: "https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg",
      tech: ["HTML","CSS","Javascript","Node.js ","Express.js", " MongoDB" ," Passport.js"," EJS", "Leaflet.js "," Cloudinary", "Joi" , " Multer"],
      features: [
        "User authentication system (registration and login)",
        "Hotel listing management for authenticated users",
        "Responsive design with Bootstrap",
        "Full CRUD functionality",
        "Secure user data management"
      ],
      github: "https://github.com/dilshad8581/wanderlust",
      live: "https://voyage-ashy.vercel.app/listings",
      year: "2025"
    },
    {
      title: "Simple Simon Game",
      description: "A web-based interactive memory game that challenges users to repeat increasingly complex sequences of colors , providing a fun way to test and improve memory skills.",
      image: "https://media.licdn.com/dms/image/v2/D5622AQHGxDslFoBCNQ/feedshare-shrink_800/feedshare-shrink_800/0/1720949970118?e=2147483647&v=beta&t=6fPSEnHvLDL0RqjCyhnvc29Kj-v5hvsEUW2c3RU5yhU",
      tech: ["HTML", "CSS", "JavaScript"],
      features: [ 
       "Multi-level sequence memory gameplay",
        "Dynamic color and sound feedback",
        "Responsive and interactive user interface",
        "Desktop application interface",
        "Score tracking for performance monitoring"
      ],
      github:"https://github.com/dilshad8581/Simon-Game",
      live: "https://simongame-alpha.vercel.app/",
      year: "2025"
    },
    {
      title: "MyGemini",
      image: assets.gemini,

      description: " Gemini Clone  AI Chat Web App A sleek full-stack app that lets users chat with an AI, save conversations, and enjoy a responsive design.      Built with React, Node.js, and MongoDB, integrating powerful AI APIs for intelligent responses.",
      tech: ["HTML", "CSS", "JavaScript" , "Vite + React"],
      features: [ 
       "New Chat Start fresh AI-powered conversations instantly",
        "Recent Chat History  View and continue past chats",
        "Responsive and interactive user interface",
        "Connects with Google Gemini or OpenAI API for smart responses",
        "Clean UI/UX Minimal, user-friendly interface for seamless interaction"
      ],
      github: "https://github.com/dilshad8581/my_gemini",
      live: "https://mygemini-henna.vercel.app/",
      year: "2025"
    },
    {
      title: "MyGemini",
      image: assets.snake,
       description:"Snake Game, A classic game built with Python and Tkinter where the player controls a snake to collect food and grow longer. It demonstrates key concepts like game loops, event handling, collision detection, and object-oriented programming.",
      tech: ["python" , "Tkinter"],
      features: [ 
        "Arrow key controls for snake movement",
        "Random food generation",
        "Growing snake body on food collection",
        "Real-time score display",
        "Game over detection (self-collision & wall collision)",
        "Restart game using spacebar after game over"

      ],
      github: "https://github.com/dilshad8581/SnakeGame",
      year: "2025"
    }
    
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"> Projects</h2>
            <p className="text-lg text-gray-600">Some of my notable work and contributions</p>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex flex-col lg:flex`}
              >
                <div className="lg:w-1/2">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>
                
                <div className="lg:w-1/2 p-8">
                  <div className="flex items-center mb-4">
                    <Calendar className="text-gray-500 mr-2" size={16} />
                    <span className="text-gray-500 text-sm">{project.year}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        <Github size={18} />
                        <span>Code</span>
                      </a>
                    )}
                    
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <ExternalLink size={18} />
                        <span>Live Demo</span>
                      </a>
                    )}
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

export default Projects;