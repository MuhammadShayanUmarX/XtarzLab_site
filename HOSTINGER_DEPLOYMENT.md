# Hostinger Deployment Guide for XtarzLab Website

## Step 1: Database Setup

1. **Login to Hostinger Control Panel**
2. **Go to MySQL Databases**
3. **Create a new database:**
   - Database name: `xtarzlab_db`
   - Username: `your_username` (note this down)
   - Password: `your_password` (note this down)

4. **Import the SQL file:**
   - Go to phpMyAdmin
   - Select your database
   - Click "Import"
   - Upload `database/xtarzlab_database.sql`

## Step 2: Update Database Configuration

1. **Edit `api/config.php`:**
   ```php
   $username = 'your_actual_username'; // Replace with your Hostinger database username
   $password = 'your_actual_password'; // Replace with your Hostinger database password
   ```

## Step 3: Build and Upload Frontend

1. **Build the React app:**
   ```bash
   npm run build
   ```

2. **Upload to Hostinger:**
   - Upload entire `dist` folder contents to `public_html`
   - Upload `api` folder to `public_html/api`

## Step 4: Create .htaccess File

Create `.htaccess` file in `public_html`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# API routes
RewriteRule ^api/(.*)$ api/$1 [L]
```

## Step 5: File Structure on Hostinger

```
public_html/
├── index.html
├── assets/
├── api/
│   ├── config.php
│   ├── projects.php
│   ├── services.php
│   ├── testimonials.php
│   ├── blogs.php
│   ├── contact.php
│   └── admin.php
├── .htaccess
└── (all other dist files)
```

## Step 6: Test Your Website

1. **Visit your domain**
2. **Test API endpoints:**
   - `yourdomain.com/api/projects.php`
   - `yourdomain.com/api/services.php`
   - `yourdomain.com/api/testimonials.php`
   - `yourdomain.com/api/blogs.php`

## Step 7: Admin Access

- **Admin URL:** `yourdomain.com/admin/login`
- **Username:** `admin`
- **Password:** `xtarzlab2024`

## Troubleshooting

### If you get "database file missing" error:
- Make sure you've created the MySQL database
- Check database credentials in `api/config.php`
- Ensure the database has been imported successfully

### If API calls fail:
- Check file permissions (644 for files, 755 for folders)
- Verify .htaccess file is in place
- Check Hostinger error logs

### If React Router doesn't work:
- Ensure .htaccess file is properly configured
- Check that all files are in `public_html` root

## Database Tables Created

- `projects` - Portfolio projects
- `services` - Services offered
- `testimonials` - Client testimonials
- `blogs` - Blog posts
- `team_members` - Team information
- `contact_messages` - Contact form submissions
- `admin_users` - Admin authentication

## API Endpoints

- `GET /api/projects.php` - Get all projects
- `GET /api/services.php` - Get all services
- `GET /api/testimonials.php` - Get all testimonials
- `GET /api/blogs.php` - Get all published blogs
- `POST /api/contact.php` - Submit contact form
- `POST /api/admin.php` - Admin operations

All endpoints return JSON responses with `success` and `data`/`message` fields.
