import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  // Projects State
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);

  // Team Members State
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamMembersLoading, setTeamMembersLoading] = useState(true);

  // Services State
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);

  // Testimonials State
  const [testimonials, setTestimonials] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  // Blogs State
  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);

  // API Fetching Functions
  const fetchProjects = async () => {
    try {
      setProjectsLoading(true);
      const response = await fetch('http://localhost:8000/api/projects.php');
      const data = await response.json();
      if (data.success) {
        setProjects(data.data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setProjectsLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      setServicesLoading(true);
      const response = await fetch('http://localhost:8000/api/services.php');
      const data = await response.json();
      if (data.success) {
        setServices(data.data);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setServicesLoading(false);
    }
  };

  const fetchTestimonials = async () => {
    try {
      setTestimonialsLoading(true);
      const response = await fetch('http://localhost:8000/api/testimonials.php');
      const data = await response.json();
      if (data.success) {
        setTestimonials(data.data);
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setTestimonialsLoading(false);
    }
  };

  const fetchTeamMembers = async () => {
    try {
      setTeamMembersLoading(true);
      const response = await fetch('http://localhost:8000/api/team.php');
      const data = await response.json();
      if (data.success) {
        setTeamMembers(data.data);
      }
    } catch (error) {
      console.error('Error fetching team members:', error);
    } finally {
      setTeamMembersLoading(false);
    }
  };

  const fetchBlogs = async () => {
    try {
      setBlogsLoading(true);
      const response = await fetch('http://localhost:8000/api/blogs.php');
      const data = await response.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setBlogsLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchProjects();
    fetchServices();
    fetchTestimonials();
    fetchTeamMembers();
    fetchBlogs();
  }, []);

  // Fallback data if API fails
  useEffect(() => {
    if (projects.length === 0 && !projectsLoading) {
      // Set fallback projects if API fails
      setProjects([
    {
      id: 1,
      title: "AI-Powered Study Assistant",
      category: "ai",
      image: "/studyassistant.png",
      description: "An intelligent study companion that uses AI to create personalized learning paths and track student progress.",
      technologies: ["React", "Node.js", "OpenAI", "MongoDB"],
      liveUrl: "https://xtarz-learn-1.vercel.app/",
      featured: true,
      status: "Live"
    },
    {
      id: 2,
      title: "SQL Query Generator",
      category: "ai",
      image: "/sqlagent.png",
      description: "Natural language to SQL converter that helps developers write complex database queries effortlessly.",
      technologies: ["Python", "FastAPI", "OpenAI", "PostgreSQL"],
      featured: true,
      status: "Live"
    },
    {
      id: 3,
      title: "Liver Disease Detection",
      category: "ai",
      image: "/liver.png",
      description: "Machine learning model for early detection of liver diseases using medical imaging and patient data.",
      technologies: ["Python", "TensorFlow", "OpenCV", "Flask"],
      featured: false,
      status: "Development"
    },
    {
      id: 4,
      title: "Thyroid Detection System",
      category: "ai",
      image: "/thyroid-project.png",
      description: "Deep learning solution for thyroid disease classification with high accuracy and real-time processing.",
      technologies: ["Python", "PyTorch", "Scikit-learn", "Docker"],
      featured: false,
      status: "Development"
    },
    {
      id: 5,
      title: "E-Commerce Mobile App",
      category: "mobile",
      image: "/project1.png",
      description: "Cross-platform mobile application with advanced features like AR try-on and AI recommendations.",
      technologies: ["React Native", "Node.js", "MongoDB", "Stripe"],
      featured: true,
      status: "Live"
    },
    {
          id: 6,
      title: "E-commerce Analytics Dashboard",
      category: "web",
      image: "/e_commerce_board.png",
          description: "Developed an interactive Power BI dashboard for an e-commerce client to track sales performance, customer behavior, and inventory insights.",
      technologies: ["Power BI", "Data Visualization", "SQL", "DAX"],
      featured: true,
      status: "Live"
    },
    {
          id: 7,
      title: "Movie Recommendation System",
      category: "ai",
      image: "/movie.png",
          description: "Content-based movie recommender system leveraging cosine similarity to suggest movies based on user preferences.",
      technologies: ["Streamlit", "Cosine Similarity", "Scikit-learn", "Python"],
      featured: false,
      status: "Live"
    }
  ]);
    }
  }, [projects.length, projectsLoading]);

  // Fallback services if API fails
  useEffect(() => {
    if (services.length === 0 && !servicesLoading) {
      setServices([
    {
      id: 1,
          title: "Web Development",
          description: "Create responsive, high-performance websites and full-stack solutions that engage your audience and boost conversions.",
      icon: "FaCode",
          features: ["React Development", "Node.js Backend", "Database Design", "API Integration"],
          price: "Starting from $300",
          featured: true
    },
    {
      id: 2,
          title: "WordPress Development",
          description: "Custom WordPress themes, plugins, and optimized sites tailored to your brand and business requirements.",
      icon: "FaWordpress",
          features: ["Custom Themes", "Plugin Development", "Performance Optimization", "SEO Integration"],
          price: "Starting from $250",
          featured: true
    },
    {
      id: 3,
          title: "Mobile App Development",
          description: "Deliver seamless mobile experiences on Android, iOS, and cross-platform that increase customer engagement and brand loyalty.",
      icon: "FaMobileAlt",
          features: ["React Native", "Flutter", "Native Development", "App Store Deployment"],
          price: "Starting from $800",
          featured: true
    },
    {
      id: 4,
          title: "AI / Machine Learning",
          description: "Automate workflows, uncover actionable insights, and accelerate innovation with custom AI models and intelligent applications.",
      icon: "FaBrain",
          features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"],
          price: "Starting from $500",
          featured: true
    },
    {
      id: 5,
          title: "Data Analytics & BI",
          description: "Gain valuable insights and optimize decisions through advanced analytics, data visualization, and real-time dashboards.",
      icon: "FaChartLine",
          features: ["Data Visualization", "Business Intelligence", "Statistical Analysis", "Custom Dashboards"],
          price: "Starting from $400",
          featured: true
    },
    {
      id: 6,
          title: "Business Automation",
          description: "Streamline operations with workflow automation and AI-driven process optimization for maximum efficiency.",
      icon: "FaCog",
          features: ["Workflow Automation", "Process Optimization", "Integration Solutions", "Custom Scripts"],
          price: "Starting from $350",
          featured: false
    },
    {
      id: 7,
          title: "AI Agents & Chatbots",
          description: "Custom GPT-based assistants, intelligent chatbots, and automation bots that enhance customer experience.",
      icon: "FaRobot",
          features: ["GPT Integration", "Custom Chatbots", "Voice Assistants", "Automation Bots"],
          price: "Starting from $450",
          featured: false
    },
    {
      id: 8,
          title: "Research & Development",
          description: "Innovative AI projects and cutting-edge research solutions that push the boundaries of technology.",
      icon: "FaFlask",
          features: ["AI Research", "Prototype Development", "Proof of Concepts", "Technical Innovation"],
          price: "Starting from $600",
          featured: false
    },
    {
      id: 9,
          title: "SaaS Product Development",
          description: "Build scalable, cloud-based software solutions with subscription models, user management, and automated billing systems.",
      icon: "FaCloud",
          features: ["SaaS Architecture", "User Management", "Subscription Billing", "Cloud Deployment"],
          price: "Starting from $1000",
          featured: false
    },
    {
      id: 10,
          title: "Digital Marketing",
          description: "Comprehensive digital marketing strategies including SEO, social media, content marketing, and PPC campaigns to boost your online presence.",
      icon: "FaBullhorn",
          features: ["SEO Optimization", "Social Media Marketing", "Content Strategy", "PPC Campaigns"],
          price: "Starting from $200",
          featured: false
        }
      ]);
    }
  }, [services.length, servicesLoading]);

  // Fallback testimonials if API fails
  useEffect(() => {
    if (testimonials.length === 0 && !testimonialsLoading) {
      setTestimonials([
        {
          id: 1,
          name: "Azeem Mansoor",
          position: "Client",
          company: null,
          image: "/azeem.png",
          rating: 5,
          review: "XtarzLab Founder Shayan is a skilled and highly experienced Machine Learning engineer. We have collaborated extensively on thyroid detection using deep learning techniques, achieving high accuracy and promising results in early diagnosis.",
          featured: true
        },
        {
          id: 2,
          name: "Noman Raheel",
          position: "Resume Writing & LinkedIn Optimization",
          company: null,
          image: "/noman-raheel.jpeg",
          rating: 5,
          review: "I am extremely satisfied with the Founder and CEO of XtarzLab and their entire team. Their services are highly professional, and the quality of their work has exceeded my expectations.",
          featured: true
        },
        {
          id: 3,
          name: "Zedbaba",
          position: "Shoes Brand",
          company: null,
          image: null,
          rating: 5,
          review: "We worked with XtarzLab to build our website and the experience was exceptional. Their team delivered a professional, modern website that perfectly represents our business.",
          featured: false
        }
      ]);
    }
  }, [testimonials.length, testimonialsLoading]);

  // Fallback team members if API fails
  useEffect(() => {
    if (teamMembers.length === 0 && !teamMembersLoading) {
      setTeamMembers([
        {
          id: 1,
          name: "Muhammad Shayan Umar",
          position: "Founder & CEO",
          image: "/founder.png",
          bio: "A visionary leader with 5+ years of experience in AI and software development. Passionate about creating innovative solutions that transform businesses and drive growth.",
          social_links: {
            linkedin: "https://www.linkedin.com/in/muhammad-shayan-umar/",
            twitter: "https://twitter.com/muhammad_shayan"
          },
          featured: true
        },
        {
          id: 2,
          name: "Muhammad Idrees",
          position: "Senior Full Stack AI Developer",
          image: "/muhammad-idrees.png",
          bio: "AI enthusiast with 5+ years of experience in machine learning and data science. Specializes in building intelligent applications and has extensive expertise in deep learning techniques.",
          social_links: {
            linkedin: "https://linkedin.com/in/muhammad-idrees",
            twitter: "https://twitter.com/muhammad_idrees"
          },
          featured: true
        },
        {
          id: 3,
          name: "Misbah",
          position: "Product Analyst",
          image: "/misbah.jpeg",
          bio: "Product Analyst with expertise in data analysis, market research, and product strategy. Specializes in identifying user needs, analyzing product performance, and driving data-driven decisions for product development and optimization.",
          social_links: {
            linkedin: "https://linkedin.com/in/misbah",
            github: "https://github.com/misbah"
          },
          featured: true
        }
      ]);
    }
  }, [teamMembers.length, teamMembersLoading]);

  // Products State
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "XtarzMedia Hub",
      description: "A comprehensive media management platform that streamlines content creation, distribution, and analytics for modern businesses.",
      image: "/mediahub.png",
      status: "Coming Soon",
      launchDate: "Q1 2026",
      features: ["Content Management", "Analytics Dashboard", "Multi-platform Publishing", "Team Collaboration"]
    },
    {
      id: 2,
      name: "XtarzVA",
      description: "An intelligent virtual assistant powered by advanced AI to automate routine tasks and enhance productivity across your organization.",
      image: "/XtarzVA.png",
      status: "Coming Soon",
      launchDate: "Q1 2026",
      features: ["Task Automation", "Natural Language Processing", "Integration APIs", "Custom Workflows"]
    }
  ]);

  // Contact Messages State
  const [contacts, setContacts] = useState([]);

  // Home Page Content State
  const [homeContent, setHomeContent] = useState({
    heroTitle: "Your Product Partner for Tackling Your Digital Frontier",
    heroSubtitle: "We are a team of AI experts, software engineers, and creative designers dedicated to building innovative solutions that drive growth and efficiency.",
    heroCta: "Explore Services",
    heroCtaLink: "/services",
    stats: [
      { number: "70+", label: "Projects Completed" },
      { number: "50+", label: "Happy Clients" },
      { number: "5+", label: "Years Experience" }
    ]
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProjects = localStorage.getItem('xtarzlab-projects');
    const savedTeam = localStorage.getItem('xtarzlab-team');
    const savedServices = localStorage.getItem('xtarzlab-services');
    const savedProducts = localStorage.getItem('xtarzlab-products');
    const savedContacts = localStorage.getItem('xtarzlab-contacts');
    const savedBlogs = localStorage.getItem('xtarzlab-blogs');
    const savedHomeContent = localStorage.getItem('xtarzlab-home-content');

    if (savedProjects) setProjects(JSON.parse(savedProjects));
    if (savedTeam) setTeamMembers(JSON.parse(savedTeam));
    if (savedServices) setServices(JSON.parse(savedServices));
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedContacts) setContacts(JSON.parse(savedContacts));
    // Clear old blog data and start fresh
    localStorage.removeItem('xtarzlab-blogs');
    // if (savedBlogs) setBlogs(JSON.parse(savedBlogs));
    if (savedHomeContent) setHomeContent(JSON.parse(savedHomeContent));
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('xtarzlab-projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('xtarzlab-team', JSON.stringify(teamMembers));
  }, [teamMembers]);

  useEffect(() => {
    localStorage.setItem('xtarzlab-services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('xtarzlab-products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('xtarzlab-contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('xtarzlab-blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('xtarzlab-home-content', JSON.stringify(homeContent));
  }, [homeContent]);

  // Project Functions
  const addProject = async (project) => {
    try {
      const response = await fetch('http://localhost:8000/api/projects.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(project)
      });
      const data = await response.json();
      if (data.success) {
        fetchProjects(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error adding project:', error);
      // Fallback to local storage if API fails
      const newProject = { ...project, id: Date.now() };
    setProjects([...projects, newProject]);
      return { success: true, message: 'Project added successfully (local storage)' };
    }
  };

  const updateProject = async (id, updatedProject) => {
    try {
      const response = await fetch('http://localhost:8000/api/projects.php', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, ...updatedProject })
      });
      const data = await response.json();
      if (data.success) {
        fetchProjects(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error updating project:', error);
      // Fallback to local storage if API fails
    setProjects(projects.map(project => 
      project.id === id ? { ...project, ...updatedProject } : project
    ));
      return { success: true, message: 'Project updated successfully (local storage)' };
    }
  };

  const deleteProject = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/projects.php?id=${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        fetchProjects(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error deleting project:', error);
      // Fallback to local storage if API fails
    setProjects(projects.filter(project => project.id !== id));
      return { success: true, message: 'Project deleted successfully (local storage)' };
    }
  };

  // Team Functions
  const addTeamMember = async (member) => {
    try {
      const response = await fetch('http://localhost:8000/api/team.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(member)
      });
      const data = await response.json();
      if (data.success) {
        fetchTeamMembers(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error adding team member:', error);
      // Fallback to local storage if API fails
      const newMember = { ...member, id: Date.now() };
    setTeamMembers([...teamMembers, newMember]);
      return { success: true, message: 'Team member added successfully (local storage)' };
    }
  };

  const updateTeamMember = async (id, updatedMember) => {
    try {
      const response = await fetch('http://localhost:8000/api/team.php', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, ...updatedMember })
      });
      const data = await response.json();
      if (data.success) {
        fetchTeamMembers(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error updating team member:', error);
      // Fallback to local storage if API fails
    setTeamMembers(teamMembers.map(member => 
      member.id === id ? { ...member, ...updatedMember } : member
    ));
      return { success: true, message: 'Team member updated successfully (local storage)' };
    }
  };

  const deleteTeamMember = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/team.php?id=${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        fetchTeamMembers(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error deleting team member:', error);
      // Fallback to local storage if API fails
    setTeamMembers(teamMembers.filter(member => member.id !== id));
      return { success: true, message: 'Team member deleted successfully (local storage)' };
    }
  };

  // Service Functions
  const addService = async (service) => {
    try {
      const response = await fetch('http://localhost:8000/api/services.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(service)
      });
      const data = await response.json();
      if (data.success) {
        fetchServices(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error adding service:', error);
      // Fallback to local storage if API fails
      const newService = { ...service, id: Date.now() };
    setServices([...services, newService]);
      return { success: true, message: 'Service added successfully (local storage)' };
    }
  };

  const updateService = async (id, updatedService) => {
    try {
      const response = await fetch('http://localhost:8000/api/services.php', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, ...updatedService })
      });
      const data = await response.json();
      if (data.success) {
        fetchServices(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error updating service:', error);
      // Fallback to local storage if API fails
    setServices(services.map(service => 
      service.id === id ? { ...service, ...updatedService } : service
    ));
      return { success: true, message: 'Service updated successfully (local storage)' };
    }
  };

  const deleteService = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/services.php?id=${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        fetchServices(); // Refresh data
      }
      return data;
    } catch (error) {
      console.error('Error deleting service:', error);
      // Fallback to local storage if API fails
    setServices(services.filter(service => service.id !== id));
      return { success: true, message: 'Service deleted successfully (local storage)' };
    }
  };

  // Product Functions
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now()
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, ...updatedProduct } : product
    ));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  // Contact Functions
  const addContact = (contact) => {
    const newContact = {
      ...contact,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: "New"
    };
    setContacts([...contacts, newContact]);
  };

  const updateContact = (id, updatedContact) => {
    setContacts(contacts.map(contact => 
      contact.id === id ? { ...contact, ...updatedContact } : contact
    ));
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  // Blog Functions
  const addBlog = (blog) => {
    const newBlog = {
      ...blog,
      id: Date.now(),
      publishDate: blog.publishDate || new Date().toISOString().split('T')[0]
    };
    setBlogs([...blogs, newBlog]);
  };

  const updateBlog = (id, updatedBlog) => {
    setBlogs(blogs.map(blog => 
      blog.id === id ? { ...blog, ...updatedBlog } : blog
    ));
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter(blog => blog.id !== id));
  };

  // Home Content Functions
  const updateHomeContent = (updatedContent) => {
    setHomeContent({ ...homeContent, ...updatedContent });
  };

  const value = {
    // Data
    projects,
    teamMembers,
    services,
    products,
    contacts,
    blogs,
    testimonials,
    homeContent,
    
    // Loading States
    projectsLoading,
    teamMembersLoading,
    servicesLoading,
    testimonialsLoading,
    blogsLoading,
    
    // Project Functions
    addProject,
    updateProject,
    deleteProject,
    
    // Team Functions
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    
    // Service Functions
    addService,
    updateService,
    deleteService,
    
    // Product Functions
    addProduct,
    updateProduct,
    deleteProduct,
    
    // Contact Functions
    addContact,
    updateContact,
    deleteContact,
    
    // Blog Functions
    addBlog,
    updateBlog,
    deleteBlog,
    
    // Home Content Functions
    updateHomeContent
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
