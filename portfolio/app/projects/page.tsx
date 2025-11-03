'use client';

import { useEffect, useRef } from 'react';
import { FiGithub, FiExternalLink, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';

type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce platform with payment integration, user authentication, and admin dashboard.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
    image: '/project1.jpg',
    github: 'https://github.com/username/ecommerce',
    demo: 'https://ecommerce-demo.com'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates and team collaboration features.',
    tags: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
    image: '/project2.jpg',
    github: 'https://github.com/username/taskapp',
    demo: 'https://taskapp-demo.com'
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'A modern portfolio website built with Next.js and Tailwind CSS, featuring dark mode and responsive design.',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    image: '/project3.jpg',
    github: 'https://github.com/username/portfolio',
    demo: 'https://yourportfolio.com'
  },
  {
    id: 4,
    title: 'Recipe Finder App',
    description: 'A recipe discovery app that suggests recipes based on available ingredients and dietary preferences.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'Spoonacular API'],
    image: '/project4.jpg',
    github: 'https://github.com/username/recipe-finder',
    demo: 'https://recipefinder-demo.com'
  },
  {
    id: 5,
    title: 'Weather Dashboard',
    description: 'A weather application providing current conditions and forecasts with a clean, intuitive interface.',
    tags: ['Vue.js', 'OpenWeather API', 'Chart.js', 'Vuex'],
    image: '/project5.jpg',
    github: 'https://github.com/username/weather-dashboard',
    demo: 'https://weather-demo.com'
  },
  {
    id: 6,
    title: 'AI Image Generator',
    description: 'An AI-powered image generation tool using DALL-E API to create unique images from text prompts.',
    tags: ['React', 'Node.js', 'OpenAI API', 'Tailwind CSS'],
    image: '/project6.jpg',
    github: 'https://github.com/username/ai-image-generator',
    demo: 'https://ai-image-demo.com'
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slideIn');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (bannerRef.current) {
      observer.observe(bannerRef.current);
    }

    return () => {
      if (bannerRef.current) {
        observer.unobserve(bannerRef.current);
      }
    };
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300">
      <div 
        ref={bannerRef}
        className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20" />
        <h3 className="text-2xl font-bold text-white relative z-10 text-center px-4">
          {project.title}
        </h3>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, index) => (
            <span 
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center">
          {project.github && (
            <a 
              href={project.github}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
            >
              <FiGithub className="mr-1.5 h-4 w-4" />
              Code
            </a>
          )}
          {project.demo && (
            <a 
              href={project.demo}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Live Demo
              <FiExternalLink className="ml-1.5 h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
          >
            <FiArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">My Projects</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A collection of my recent work and side projects. Each project was built to solve unique challenges and improve my skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.6s ease-out forwards;
        }
        
        .animate-delay-100 {
          animation-delay: 0.1s;
        }
        
        .animate-delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}
