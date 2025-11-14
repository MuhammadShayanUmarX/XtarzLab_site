import React, { useState, useEffect } from 'react';
import { Helmet } from "react-helmet-async";
import { useNavigate } from 'react-router-dom';
import { 
  FaChartBar, 
  FaProjectDiagram, 
  FaUsers, 
  FaCog, 
  FaSignOutAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendar,
  FaBlog,
  FaBox,
  FaHome,
  FaNewspaper
} from 'react-icons/fa';
import { useData } from '../context/DataContext';
import ProjectForm from '../components/admin/ProjectForm';
import TeamForm from '../components/admin/TeamForm';
import ProductForm from '../components/admin/ProductForm';
import BlogForm from '../components/admin/BlogForm';
import ServiceForm from '../components/admin/ServiceForm';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);
  const [editingService, setEditingService] = useState(null);
  
  const {
    projects,
    teamMembers,
    services,
    products,
    contacts,
    blogs,
    homeContent,
    addProject,
    updateProject,
    deleteProject,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember,
    addProduct,
    updateProduct,
    deleteProduct,
    addBlog,
    updateBlog,
    deleteBlog,
    addService,
    updateService,
    deleteService,
    updateHomeContent
  } = useData();

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  // Project handlers
  const handleAddProject = () => {
    setEditingProject(null);
    setShowProjectForm(true);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  const handleSaveProject = async (projectData) => {
    try {
      if (editingProject) {
        await updateProject(editingProject.id, projectData);
      } else {
        await addProject(projectData);
      }
      setShowProjectForm(false);
      setEditingProject(null);
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const handleCancelProject = () => {
    setShowProjectForm(false);
    setEditingProject(null);
  };

  // Team handlers
  const handleAddTeamMember = () => {
    setEditingMember(null);
    setShowTeamForm(true);
  };

  const handleEditTeamMember = (member) => {
    setEditingMember(member);
    setShowTeamForm(true);
  };

  const handleSaveTeamMember = async (memberData) => {
    try {
      if (editingMember) {
        await updateTeamMember(editingMember.id, memberData);
      } else {
        await addTeamMember(memberData);
      }
      setShowTeamForm(false);
      setEditingMember(null);
    } catch (error) {
      console.error('Error saving team member:', error);
    }
  };

  const handleCancelTeamMember = () => {
    setShowTeamForm(false);
    setEditingMember(null);
  };

  // Product handlers
  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowProductForm(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData);
    }
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleCancelProduct = () => {
    setShowProductForm(false);
    setEditingProduct(null);
  };

  // Blog handlers
  const handleAddBlog = () => {
    setEditingBlog(null);
    setShowBlogForm(true);
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setShowBlogForm(true);
  };

  const handleSaveBlog = async (blogData) => {
    try {
      if (editingBlog) {
        await updateBlog(editingBlog.id, blogData);
      } else {
        await addBlog(blogData);
      }
      setShowBlogForm(false);
      setEditingBlog(null);
    } catch (error) {
      console.error('Error saving blog:', error);
    }
  };

  const handleCancelBlog = () => {
    setShowBlogForm(false);
    setEditingBlog(null);
  };

  // Service handlers
  const handleAddService = () => {
    setEditingService(null);
    setShowServiceForm(true);
  };

  const handleEditService = (service) => {
    setEditingService(service);
    setShowServiceForm(true);
  };

  const handleSaveService = async (serviceData) => {
    try {
      if (editingService) {
        await updateService(editingService.id, serviceData);
      } else {
        await addService(serviceData);
      }
      setShowServiceForm(false);
      setEditingService(null);
    } catch (error) {
      console.error('Error saving service:', error);
    }
  };

  const handleCancelService = () => {
    setShowServiceForm(false);
    setEditingService(null);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-primary-700 mb-6">Dashboard Overview</h2>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Projects</p>
              <p className="text-3xl font-bold text-primary-700">{projects.length}</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-full">
              <FaProjectDiagram className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Team Members</p>
              <p className="text-3xl font-bold text-primary-700">{teamMembers.length}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FaUsers className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Products</p>
              <p className="text-3xl font-bold text-primary-700">{products.length}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <FaBox className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">New Contacts</p>
              <p className="text-3xl font-bold text-primary-700">{contacts.filter(c => c.status === 'New').length}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <FaEnvelope className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-primary-700 mb-4">Recent Contacts</h3>
        <div className="space-y-3">
          {contacts.slice(0, 5).map(contact => (
            <div key={contact.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 rounded-full">
                  <FaUser className="h-4 w-4 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-primary-700">{contact.name}</p>
                  <p className="text-sm text-gray-600">{contact.message}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                contact.status === 'New' ? 'bg-green-100 text-green-800' : 'bg-primary-100 text-primary-700'
              }`}>
                {contact.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary-700">Projects Management</h2>
        <button 
          onClick={handleAddProject}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FaPlus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-primary-700">{project.title}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                project.status === 'Live' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {project.status}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-1 mb-4">
              {project.technologies.slice(0, 3).map(tech => (
                <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleEditProject(project)}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
              >
                <FaEdit className="h-4 w-4" />
                <span className="text-sm">Edit</span>
              </button>
              {project.liveUrl && (
                <a 
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-green-600 hover:text-green-700"
                >
                  <FaEye className="h-4 w-4" />
                  <span className="text-sm">View</span>
                </a>
              )}
              <button 
                onClick={async () => {
                  if (window.confirm('Are you sure you want to delete this project?')) {
                    await deleteProject(project.id);
                  }
                }}
                className="flex items-center space-x-1 text-red-600 hover:text-red-700"
              >
                <FaTrash className="h-4 w-4" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTeam = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary-700">Team Management</h2>
        <button 
          onClick={handleAddTeamMember}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FaPlus className="h-4 w-4" />
          <span>Add Member</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map(member => (
          <div key={member.id} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-primary-700">{member.name}</h3>
                <p className="text-gray-600 text-sm">{member.position}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleEditTeamMember(member)}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
              >
                <FaEdit className="h-4 w-4" />
                <span className="text-sm">Edit</span>
              </button>
              <button 
                onClick={async () => {
                  if (window.confirm('Are you sure you want to delete this team member?')) {
                    await deleteTeamMember(member.id);
                  }
                }}
                className="flex items-center space-x-1 text-red-600 hover:text-red-700"
              >
                <FaTrash className="h-4 w-4" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary-700">Products Management</h2>
        <button 
          onClick={handleAddProduct}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FaPlus className="h-4 w-4" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-primary-700">{product.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                product.status === 'Live' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {product.status}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{product.description}</p>
            <p className="text-sm text-gray-500 mb-4">Launch: {product.launchDate}</p>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleEditProduct(product)}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
              >
                <FaEdit className="h-4 w-4" />
                <span className="text-sm">Edit</span>
              </button>
              <button 
                onClick={() => deleteProduct(product.id)}
                className="flex items-center space-x-1 text-red-600 hover:text-red-700"
              >
                <FaTrash className="h-4 w-4" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContacts = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-primary-700">Contact Messages</h2>
      
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {contacts.map(contact => (
                <tr key={contact.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-700">{contact.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{contact.message}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      contact.status === 'New' ? 'bg-green-100 text-green-800' : 'bg-primary-100 text-primary-700'
                    }`}>
                      {contact.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button className="text-primary-600 hover:text-primary-800">Reply</button>
                      <button className="text-red-600 hover:text-red-900">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderServices = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary-700">Services Management</h2>
        <button 
          onClick={handleAddService}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FaPlus className="h-4 w-4" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {services.map(service => (
          <div key={service.id} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-primary-700">{service.name}</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">{service.description}</p>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleEditService(service)}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
              >
                <FaEdit className="h-4 w-4" />
                <span className="text-sm">Edit</span>
              </button>
              <button 
                onClick={async () => {
                  if (window.confirm('Are you sure you want to delete this service?')) {
                    await deleteService(service.id);
                  }
                }}
                className="flex items-center space-x-1 text-red-600 hover:text-red-700"
              >
                <FaTrash className="h-4 w-4" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBlogs = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-primary-700">Blog Management</h2>
        <button 
          onClick={handleAddBlog}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <FaPlus className="h-4 w-4" />
          <span>Add Blog Post</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {blogs.map(blog => (
          <div key={blog.id} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-primary-700">{blog.title}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                blog.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {blog.published ? 'Published' : 'Draft'}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{blog.excerpt}</p>
            <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
              <span>{blog.category}</span>
              <span>{blog.readTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleEditBlog(blog)}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
              >
                <FaEdit className="h-4 w-4" />
                <span className="text-sm">Edit</span>
              </button>
              <button 
                onClick={async () => {
                  if (window.confirm('Are you sure you want to delete this blog post?')) {
                    await deleteBlog(blog.id);
                  }
                }}
                className="flex items-center space-x-1 text-red-600 hover:text-red-700"
              >
                <FaTrash className="h-4 w-4" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Admin Dashboard - XtarzLab</title>
        <meta name="description" content="XtarzLab admin dashboard for managing content, projects, team members, and website data." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary-700 rounded-lg p-2 shadow-sm">
                  <img
                    src="/logo.png"
                    alt="XtarzLab"
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div>
                  <span className="text-xl font-bold text-primary-700">XtarzLab</span>
                  <span className="text-xs text-gray-600 block">Admin Panel</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-700"
            >
              <FaSignOutAlt className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'overview' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaChartBar className="h-5 w-5" />
                <span>Overview</span>
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'projects' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaProjectDiagram className="h-5 w-5" />
                <span>Projects</span>
              </button>
              <button
                onClick={() => setActiveTab('team')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'team' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaUsers className="h-5 w-5" />
                <span>Team</span>
              </button>
              <button
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'products' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaBox className="h-5 w-5" />
                <span>Products</span>
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'services' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaCog className="h-5 w-5" />
                <span>Services</span>
              </button>
              <button
                onClick={() => setActiveTab('blogs')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'blogs' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaBlog className="h-5 w-5" />
                <span>Blogs</span>
              </button>
              <button
                onClick={() => setActiveTab('home')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'home' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaHome className="h-5 w-5" />
                <span>Home Page</span>
              </button>
              <button
                onClick={() => setActiveTab('contacts')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'contacts' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaEnvelope className="h-5 w-5" />
                <span>Contacts</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'projects' && renderProjects()}
            {activeTab === 'team' && renderTeam()}
            {activeTab === 'products' && renderProducts()}
            {activeTab === 'services' && renderServices()}
            {activeTab === 'blogs' && renderBlogs()}
            {activeTab === 'home' && <div className="text-center py-12"><h2 className="text-2xl font-bold text-primary-700">Home Page Management - Coming Soon</h2></div>}
            {activeTab === 'contacts' && renderContacts()}
          </div>
        </div>
      </div>

      {/* Forms */}
      {showProjectForm && (
        <ProjectForm
          project={editingProject}
          onSave={handleSaveProject}
          onCancel={handleCancelProject}
          isEditing={!!editingProject}
        />
      )}

      {showTeamForm && (
        <TeamForm
          member={editingMember}
          onSave={handleSaveTeamMember}
          onCancel={handleCancelTeamMember}
          isEditing={!!editingMember}
        />
      )}

      {showProductForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={handleCancelProduct}
          isEditing={!!editingProduct}
        />
      )}

      {showBlogForm && (
        <BlogForm
          blog={editingBlog}
          onSave={handleSaveBlog}
          onCancel={handleCancelBlog}
          isEditing={!!editingBlog}
        />
      )}

      {showServiceForm && (
        <ServiceForm
          service={editingService}
          onSave={handleSaveService}
          onCancel={handleCancelService}
          isEditing={!!editingService}
        />
      )}
    </div>
  );
};

export default AdminDashboard;