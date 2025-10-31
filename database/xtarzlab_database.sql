-- XtarzLab Database Schema
-- Created for Hostinger hosting

CREATE DATABASE IF NOT EXISTS xtarzlab_db;
USE xtarzlab_db;

-- Projects Table
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    technologies JSON,
    live_url VARCHAR(255),
    featured BOOLEAN DEFAULT FALSE,
    status ENUM('Live', 'Development', 'Completed') DEFAULT 'Development',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services Table
CREATE TABLE services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(100) NOT NULL,
    features JSON,
    price VARCHAR(100),
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Testimonials Table
CREATE TABLE testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    image VARCHAR(255),
    rating INT DEFAULT 5,
    review TEXT NOT NULL,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Blogs Table
CREATE TABLE blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content LONGTEXT NOT NULL,
    featured_image VARCHAR(255),
    author VARCHAR(255) DEFAULT 'XtarzLab Team',
    tags JSON,
    published BOOLEAN DEFAULT FALSE,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Team Members Table
CREATE TABLE team_members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    image VARCHAR(255),
    bio TEXT,
    social_links JSON,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact Messages Table
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status ENUM('new', 'read', 'replied') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admin Users Table
CREATE TABLE admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'editor') DEFAULT 'admin',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Data

-- Sample Projects
INSERT INTO projects (title, category, image, description, technologies, live_url, featured, status) VALUES
('AI-Powered Study Assistant', 'ai', '/studyassistant.png', 'An intelligent study companion that uses AI to create personalized learning paths and track student progress.', '["React", "Node.js", "OpenAI", "MongoDB"]', 'https://xtarz-learn-1.vercel.app/', TRUE, 'Live'),
('SQL Query Generator', 'ai', '/sqlagent.png', 'Natural language to SQL converter that helps developers write complex database queries effortlessly.', '["Python", "FastAPI", "OpenAI", "PostgreSQL"]', '', TRUE, 'Live'),
('Liver Disease Detection', 'ai', '/liver.png', 'Machine learning model for early detection of liver diseases using medical imaging and patient data.', '["Python", "TensorFlow", "OpenCV", "Flask"]', '', FALSE, 'Development'),
('Thyroid Detection System', 'ai', '/thyroid-project.png', 'Deep learning solution for thyroid disease classification with high accuracy and real-time processing.', '["Python", "PyTorch", "Scikit-learn", "Docker"]', '', FALSE, 'Development'),
('E-Commerce Mobile App', 'mobile', '/project1.png', 'Cross-platform mobile application with advanced features like AR try-on and AI recommendations.', '["React Native", "Node.js", "MongoDB", "Stripe"]', '', TRUE, 'Live'),
('E-commerce Analytics Dashboard', 'web', '/e_commerce_board.png', 'Developed an interactive Power BI dashboard for an e-commerce client to track sales performance, customer behavior, and inventory insights. Delivered data-driven visualizations and actionable business intelligence to support strategic decision-making.', '["Power BI", "Data Visualization", "SQL", "DAX"]', '', TRUE, 'Live'),
('Movie Recommendation System', 'ai', '/movie.png', 'Content-based movie recommender system leveraging cosine similarity to suggest movies based on user preferences from a large IMDb dataset. Deployed as an interactive Streamlit web app.', '["Streamlit", "Cosine Similarity", "Scikit-learn", "Python"]', '', FALSE, 'Live');

-- Sample Services
INSERT INTO services (title, description, icon, features, price, featured) VALUES
('Web Development', 'Create responsive, high-performance websites and full-stack solutions that engage your audience and boost conversions.', 'FaCode', '["React Development", "Node.js Backend", "Database Design", "API Integration"]', 'Starting from $300', TRUE),
('WordPress Development', 'Custom WordPress themes, plugins, and optimized sites tailored to your brand and business requirements.', 'FaWordpress', '["Custom Themes", "Plugin Development", "Performance Optimization", "SEO Integration"]', 'Starting from $250', TRUE),
('Mobile App Development', 'Deliver seamless mobile experiences on Android, iOS, and cross-platform that increase customer engagement and brand loyalty.', 'FaMobileAlt', '["React Native", "Flutter", "Native Development", "App Store Deployment"]', 'Starting from $800', TRUE),
('AI / Machine Learning', 'Automate workflows, uncover actionable insights, and accelerate innovation with custom AI models and intelligent applications.', 'FaBrain', '["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"]', 'Starting from $500', TRUE),
('Data Analytics & BI', 'Gain valuable insights and optimize decisions through advanced analytics, data visualization, and real-time dashboards.', 'FaChartLine', '["Data Visualization", "Business Intelligence", "Statistical Analysis", "Custom Dashboards"]', 'Starting from $400', TRUE),
('Business Automation', 'Streamline operations with workflow automation and AI-driven process optimization for maximum efficiency.', 'FaCog', '["Workflow Automation", "Process Optimization", "Integration Solutions", "Custom Scripts"]', 'Starting from $350', FALSE),
('AI Agents & Chatbots', 'Custom GPT-based assistants, intelligent chatbots, and automation bots that enhance customer experience.', 'FaRobot', '["GPT Integration", "Custom Chatbots", "Voice Assistants", "Automation Bots"]', 'Starting from $450', FALSE),
('Research & Development', 'Innovative AI projects and cutting-edge research solutions that push the boundaries of technology.', 'FaFlask', '["AI Research", "Prototype Development", "Proof of Concepts", "Technical Innovation"]', 'Starting from $600', FALSE),
('SaaS Product Development', 'Build scalable, cloud-based software solutions with subscription models, user management, and automated billing systems.', 'FaCloud', '["SaaS Architecture", "User Management", "Subscription Billing", "Cloud Deployment"]', 'Starting from $1000', FALSE),
('Digital Marketing', 'Comprehensive digital marketing strategies including SEO, social media, content marketing, and PPC campaigns to boost your online presence.', 'FaBullhorn', '["SEO Optimization", "Social Media Marketing", "Content Strategy", "PPC Campaigns"]', 'Starting from $200', FALSE);

-- Sample Testimonials
INSERT INTO testimonials (name, position, company, image, rating, review, featured) VALUES
('Azeem Mansoor', 'Client', NULL, '/azeem.png', 5, 'XtarzLab Founder Shayan is a skilled and highly experienced Machine Learning engineer. We have collaborated extensively on thyroid detection using deep learning techniques, achieving high accuracy and promising results in early diagnosis.', TRUE),
('Noman Raheel', 'Resume Writing & LinkedIn Optimization', NULL, '/noman-raheel.jpeg', 5, 'I am extremely satisfied with the Founder and CEO of XtarzLab and their entire team. Their services are highly professional, and the quality of their work has exceeded my expectations. Communication throughout the process was clear, timely, and respectful. I truly appreciate their dedication, creativity, and commitment to delivering excellent results. I highly recommend XtarzLab to anyone seeking reliable and professional service.', TRUE),
('Zedbaba', 'Shoes Brand', NULL, NULL, 5, 'We worked with XtarzLab to build our website and the experience was exceptional. Their team delivered a professional, modern website that perfectly represents our business. The communication was clear throughout the project, and they delivered exactly what we needed on time. Highly recommended for web development services.', FALSE),
('Carter Johnson', 'Startup Founder', NULL, NULL, 5, 'XtarzLab helped us develop our mobile application from concept to deployment. Their technical expertise and attention to detail were impressive. The app has been well-received by our users and the development process was smooth and professional.', FALSE),
('Emma Williams', 'E-commerce Manager', NULL, NULL, 5, 'We needed a custom e-commerce solution and XtarzLab delivered beyond our expectations. Their team understood our requirements perfectly and created a user-friendly platform that has significantly improved our online sales. Great work and excellent support.', FALSE),
('James Miller', 'Tech Entrepreneur', NULL, NULL, 5, 'XtarzLab\'s AI and automation solutions have transformed our business operations. Their innovative approach and technical expertise helped us streamline our processes and increase efficiency. The team is professional, responsive, and delivers quality work.', FALSE),
('Sophia Davis', 'Digital Marketing Specialist', NULL, NULL, 5, 'Working with XtarzLab on our digital marketing automation was a great experience. They developed custom tools that have improved our campaign performance and saved us valuable time. Their technical knowledge and business understanding make them a reliable partner.', FALSE);

-- Sample Blogs
INSERT INTO blogs (title, slug, excerpt, content, featured_image, author, tags, published, featured) VALUES
('Atlas Browser Launched by OpenAI - A Revolution in AI-Powered Browsing', 'atlas-browser-openai-revolution', 'The digital world just took a massive leap forward with the launch of Atlas Browser by OpenAI. Designed to transform the way people interact with the internet, Atlas isn\'t just another browser; it\'s an AI-powered gateway to an intelligent web experience.', '<h2>Introduction</h2><p>The digital world just took a massive leap forward with the launch of Atlas Browser by OpenAI. Designed to transform the way people interact with the internet, Atlas isn\'t just another browser; it\'s an AI-powered gateway to an intelligent web experience.</p><h2>What Makes Atlas Different?</h2><p>Atlas Browser represents a paradigm shift in how we browse the internet. Unlike traditional browsers that simply display web pages, Atlas integrates advanced AI capabilities directly into the browsing experience...</p>', '/atlas.png', 'XtarzLab Team', '["AI", "Technology", "OpenAI", "Browser"]', TRUE, TRUE),
('The Future of Freelancing: Trends to Watch in 2024', 'future-freelancing-trends-2024', 'The freelance landscape is constantly evolving, driven by technological advancements, shifting market demands, and changing work habits. As we move into 2024, several trends are emerging that will significantly impact the way freelancers work and the services they offer.', '<h2>The Evolution of Work</h2><p>Freelancing has evolved significantly over the past decade, transforming from a niche career choice to a mainstream professional path. The rise of remote work, digital platforms, and AI tools has created unprecedented opportunities for skilled professionals to build successful freelance careers...</p>', '/future_of_freelancing.png', 'XtarzLab Team', '["Freelancing", "Future of Work", "Technology", "Business"]', TRUE, FALSE),
('Data Analytics: Six Common Problem Types', 'data-analytics-six-problem-types', 'Data analytics is so much more than just plugging information into a platform to find insights. It is about solving problems. To get to the root of these problems and find practical solutions, there are lots of opportunities for creative thinking.', '<h2>Understanding Data Analytics Problems</h2><p>Data analytics is so much more than just plugging information into a platform to find insights. It is about solving problems. To get to the root of these problems and find practical solutions, there are lots of opportunities for creative thinking. No matter the problem, the first and most important step is understanding it...</p>', '/things_in_data_analytics.png', 'XtarzLab Team', '["Data Analytics", "Problem Solving", "Business Intelligence", "Data Science"]', TRUE, FALSE);

-- Sample Team Members
INSERT INTO team_members (name, position, image, bio, social_links, featured) VALUES
('Muhammad Shayan Umar', 'Founder & CEO', '/founder.png', 'A visionary leader with 5+ years of experience in AI and software development. Passionate about creating innovative solutions that transform businesses and drive growth. Under his leadership, XtarzLab has grown from a startup to a leading AI development company, delivering cutting-edge solutions to clients worldwide.', '{"linkedin": "https://www.linkedin.com/in/muhammad-shayan-umar/", "twitter": "https://twitter.com/muhammad_shayan"}', TRUE),
('Muhammad Idrees', 'Senior Full Stack AI Developer', '/muhammad-idrees.png', 'AI enthusiast with 5+ years of experience in machine learning and data science. Specializes in building intelligent applications and has extensive expertise in deep learning techniques for medical diagnosis and business automation.', '{"linkedin": "https://linkedin.com/in/muhammad-idrees", "twitter": "https://twitter.com/muhammad_idrees"}', TRUE),
('Misbah', 'Product Analyst', '/misbah.jpeg', 'Product Analyst with expertise in data analysis, market research, and product strategy. Specializes in identifying user needs, analyzing product performance, and driving data-driven decisions for product development and optimization.', '{"linkedin": "https://linkedin.com/in/misbah", "github": "https://github.com/misbah"}', TRUE);

-- Admin User (password: xtarzlab2024)
INSERT INTO admin_users (username, email, password_hash, role) VALUES
('admin', 'admin@xtarzlab.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Create indexes for better performance
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_services_featured ON services(featured);
CREATE INDEX idx_testimonials_featured ON testimonials(featured);
CREATE INDEX idx_blogs_published ON blogs(published);
CREATE INDEX idx_blogs_featured ON blogs(featured);
CREATE INDEX idx_contact_status ON contact_messages(status);
