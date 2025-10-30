import React from 'react'
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaAws,
  FaDocker,
  FaGitAlt,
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
  SiJavascript,
  SiOpenai,
  SiHuggingface,
  SiStreamlit,
  SiFastapi,
  SiFlask,
  SiPandas,
  SiNumpy,
  SiScikitlearn
} from 'react-icons/si'
import { 
  FaBrain,
  FaRobot,
  FaCogs,
  FaNetworkWired,
  FaChartLine,
  FaDatabase,
  FaCloud
} from 'react-icons/fa'

const TechStack = () => {
  const technologies = [
    // Frontend Technologies
    { icon: <FaReact />, name: "React", color: "text-slate-600" },
    { icon: <SiNextdotjs />, name: "Next.js", color: "text-primary-600" },
    { icon: <FaVuejs />, name: "Vue.js", color: "text-green-500" },
    { icon: <FaAngular />, name: "Angular", color: "text-red-600" },
    { icon: <SiTypescript />, name: "TypeScript", color: "text-slate-600" },
    { icon: <SiJavascript />, name: "JavaScript", color: "text-yellow-500" },
    { icon: <SiTailwindcss />, name: "Tailwind", color: "text-teal-500" },
    
    // Backend Technologies
    { icon: <FaNodeJs />, name: "Node.js", color: "text-green-600" },
    { icon: <FaPython />, name: "Python", color: "text-slate-600" },
    { icon: <SiFastapi />, name: "FastAPI", color: "text-green-500" },
    { icon: <SiFlask />, name: "Flask", color: "text-gray-600" },
    
    // AI/ML Frameworks
    { icon: <FaBrain />, name: "LangChain", color: "text-slate-600" },
    { icon: <FaNetworkWired />, name: "LangGraph", color: "text-primary-600" },
    { icon: <FaRobot />, name: "CrewAI", color: "text-cyan-600" },
    { icon: <SiOpenai />, name: "OpenAI", color: "text-green-600" },
    { icon: <SiHuggingface />, name: "Hugging Face", color: "text-yellow-500" },
    { icon: <SiTensorflow />, name: "TensorFlow", color: "text-orange-500" },
    { icon: <SiPytorch />, name: "PyTorch", color: "text-red-500" },
    { icon: <SiScikitlearn />, name: "Scikit-learn", color: "text-orange-600" },
    { icon: <SiPandas />, name: "Pandas", color: "text-slate-600" },
    { icon: <SiNumpy />, name: "NumPy", color: "text-slate-600" },
    { icon: <SiStreamlit />, name: "Streamlit", color: "text-red-600" },
    
    // Databases
    { icon: <SiMongodb />, name: "MongoDB", color: "text-green-600" },
    { icon: <SiPostgresql />, name: "PostgreSQL", color: "text-slate-600" },
    { icon: <SiRedis />, name: "Redis", color: "text-red-600" },
    { icon: <FaDatabase />, name: "SQLite", color: "text-slate-600" },
    
    // Cloud & DevOps
    { icon: <FaAws />, name: "AWS", color: "text-orange-600" },
    { icon: <FaCloud />, name: "Azure", color: "text-slate-600" },
    { icon: <FaDocker />, name: "Docker", color: "text-slate-600" },
    { icon: <SiKubernetes />, name: "Kubernetes", color: "text-slate-600" },
    { icon: <FaGitAlt />, name: "Git", color: "text-orange-600" },
    
    // Other Tools
    { icon: <SiFirebase />, name: "Firebase", color: "text-yellow-600" },
    { icon: <SiGraphql />, name: "GraphQL", color: "text-slate-600" },
    { icon: <FaCogs />, name: "Celery", color: "text-green-500" },
    { icon: <FaChartLine />, name: "Power BI", color: "text-yellow-500" }
  ]

  return (
    <section id="techstack" className="py-20 bg-gray-50 text-gray-900">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-primary-600">
            Our Tech Stack
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We leverage cutting-edge technologies to build robust, scalable, and innovative solutions
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 flex flex-col items-center justify-center space-y-2 hover:shadow-lg transition-all duration-300 group shadow-sm border border-gray-200 min-h-[100px]"
            >
              <div className={`text-3xl ${tech.color} group-hover:scale-110 transition-transform duration-300`}>
                {tech.icon}
              </div>
              <span className="text-xs font-medium text-gray-700 group-hover:text-primary-600 text-center">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Our diverse technology stack enables us to choose the right tools for each project, 
            ensuring optimal performance, scalability, and maintainability for your digital solutions.
          </p>
        </div>
      </div>
    </section>
  )
}

export default TechStack

