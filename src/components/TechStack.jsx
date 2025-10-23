import React from 'react'
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaAws,
  FaDocker,
  FaGitAlt,
  FaDatabase,
  FaVuejs,
  FaAngular
} from 'react-icons/fa'
import { 
  SiTensorflow, 
  SiPytorch, 
  SiMongodb, 
  SiPostgresql,
  SiKubernetes,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiFirebase,
  SiGraphql,
  SiRedis,
  SiJavascript
} from 'react-icons/si'

const TechStack = () => {
  const technologies = [
    { icon: <FaReact />, name: "React", color: "text-blue-500" },
    { icon: <SiNextdotjs />, name: "Next.js", color: "text-black" },
    { icon: <FaVuejs />, name: "Vue.js", color: "text-green-500" },
    { icon: <FaAngular />, name: "Angular", color: "text-red-600" },
    { icon: <FaNodeJs />, name: "Node.js", color: "text-green-600" },
    { icon: <FaPython />, name: "Python", color: "text-blue-600" },
    { icon: <SiTypescript />, name: "TypeScript", color: "text-blue-600" },
    { icon: <SiJavascript />, name: "JavaScript", color: "text-yellow-500" },
    { icon: <SiTensorflow />, name: "TensorFlow", color: "text-orange-500" },
    { icon: <SiPytorch />, name: "PyTorch", color: "text-red-500" },
    { icon: <SiMongodb />, name: "MongoDB", color: "text-green-600" },
    { icon: <SiPostgresql />, name: "PostgreSQL", color: "text-blue-700" },
    { icon: <FaAws />, name: "AWS", color: "text-orange-600" },
    { icon: <FaDocker />, name: "Docker", color: "text-blue-500" },
    { icon: <SiKubernetes />, name: "Kubernetes", color: "text-blue-600" },
    { icon: <FaGitAlt />, name: "Git", color: "text-orange-600" },
    { icon: <SiTailwindcss />, name: "Tailwind", color: "text-teal-500" },
    { icon: <SiFirebase />, name: "Firebase", color: "text-yellow-600" },
    { icon: <SiGraphql />, name: "GraphQL", color: "text-pink-600" },
    { icon: <SiRedis />, name: "Redis", color: "text-red-600" }
  ]

  return (
    <section id="techstack" className="py-20 bg-gradient-to-br from-dark-900 to-dark-800 text-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Tech Stack
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            We leverage cutting-edge technologies to build robust, scalable, and innovative solutions
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center justify-center space-y-3 hover:bg-white/10 hover:scale-105 transition-all duration-300 group"
            >
              <div className={`text-5xl ${tech.color} group-hover:scale-110 transition-transform duration-300`}>
                {tech.icon}
              </div>
              <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-300 max-w-4xl mx-auto">
            Our diverse technology stack enables us to choose the right tools for each project, 
            ensuring optimal performance, scalability, and maintainability for your digital solutions.
          </p>
        </div>
      </div>
    </section>
  )
}

export default TechStack

