# Sugo Advertising - Professional Website

A complete full-stack advertising agency website built with **React**, **FastAPI**, and **MongoDB**. Features a modern white and red theme, comprehensive service management, portfolio showcase, and a powerful admin dashboard.

## 🚀 Features

### Public Website
- **Homepage**: Hero section, statistics, services overview, testimonials, and CTAs
- **Services Page**: Complete service catalog with detailed modals
- **Portfolio Page**: Filterable project gallery with categories
- **About Us**: Company story, mission, vision, values, and team
- **Contact Page**: Contact form with Google Maps integration
- **Get Quote Page**: Comprehensive quote request form
- **WhatsApp Integration**: Floating WhatsApp button for instant communication

### Admin Dashboard
- **Overview Dashboard**: Real-time statistics and metrics
- **Lead Management**: View, update status, and manage quote requests
- **Contact Management**: View and respond to contact form submissions
- **Services Management**: Full CRUD operations for services
- **Portfolio Management**: Add, edit, and delete portfolio projects
- **JWT Authentication**: Secure admin access with token-based auth

## 🎨 Design Features

- **White & Red Theme**: Bold, attention-grabbing color scheme
- **Glass-morphism Effects**: Modern UI with backdrop blur
- **Responsive Design**: Mobile-first approach, works on all devices
- **Smooth Animations**: Fade-in, slide-in, and hover effects
- **Sticky Navigation**: Always accessible navigation bar
- **Professional Typography**: Space Grotesk for headings, Inter for body

## 🛠️ Technology Stack

### Frontend
- React 19
- TailwindCSS
- Shadcn/UI Components
- React Router DOM
- Axios
- Sonner (Toast notifications)
- Lucide React (Icons)

### Backend
- FastAPI
- MongoDB with Motor (async driver)
- JWT Authentication
- Pydantic for validation
- Bcrypt for password hashing

## 📦 Installation & Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- MongoDB

### Backend Setup

1. Install dependencies:
```bash
cd /app/backend
pip install -r requirements.txt
```

2. Environment variables are already configured in `.env`:
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=test_database
CORS_ORIGINS=*
JWT_SECRET_KEY=sugo-advertising-secret-key-2025
```

3. Seed the database:
```bash
python3 /app/scripts/seed_data.py
```

### Frontend Setup

1. Install dependencies:
```bash
cd /app/frontend
yarn install
```

2. Environment variables are in `.env`:
```
REACT_APP_BACKEND_URL=[configured for production]
```

## 🎯 Running the Application

### Development Mode

The application runs automatically via supervisor:

```bash
# Check status
sudo supervisorctl status

# Restart services
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
```

### Accessing the Application

- **Public Website**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
- **Backend API**: http://localhost:8001/api

## 🔐 Admin Credentials

```
Email: admin@sugo.com
Password: admin123
```

## 📊 Database Collections

### Services
- **id**: Unique identifier
- **title**: Service name
- **description**: Service details
- **icon**: Emoji icon
- **image**: Optional image URL
- **order**: Display order

### Portfolio Projects
- **id**: Unique identifier
- **name**: Project name
- **category**: Project category (Hoardings, Auto Ads, etc.)
- **description**: Project details
- **images**: Array of image URLs
- **timestamp**: Creation date

### Quote Requests
- **id**: Unique identifier
- **name**: Client name
- **phone**: Contact number
- **business_type**: Type of business
- **service_needed**: Requested service
- **budget**: Budget range
- **city**: Location
- **status**: new / contacted / closed
- **timestamp**: Submission date

### Contact Forms
- **id**: Unique identifier
- **name**: Sender name
- **email**: Email address
- **phone**: Contact number
- **message**: Message content
- **timestamp**: Submission date

### Admins
- **id**: Unique identifier
- **email**: Admin email
- **password_hash**: Hashed password
- **name**: Admin name

## 🎨 Customization

### Changing Colors

Edit `/app/frontend/src/App.css`:

```css
/* Primary Red Color */
.red-accent { color: #DC2626; }
.bg-red-600 { background: #DC2626; }

/* Adjust gradient */
.hero-gradient {
  background: linear-gradient(135deg, #FFFFFF 0%, #FEE2E2 50%, #FFFFFF 100%);
}
```

### Adding Services

Use the admin dashboard or directly via API:

```bash
curl -X POST http://localhost:8001/api/admin/services \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Service",
    "description": "Service description",
    "icon": "🎯",
    "order": 10
  }'
```

### Adding Portfolio Projects

Through admin dashboard or API:

```bash
curl -X POST http://localhost:8001/api/admin/portfolio \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Campaign Name",
    "category": "Hoardings",
    "description": "Project details",
    "images": ["https://example.com/image.jpg"]
  }'
```

## 📱 API Documentation

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/` | Health check |
| POST | `/api/quotes` | Submit quote request |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/services` | Get all services |
| GET | `/api/portfolio` | Get portfolio projects |
| GET | `/api/portfolio/categories` | Get portfolio categories |

### Admin Endpoints (Requires JWT Token)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin authentication |
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/quotes` | Get all quotes |
| PATCH | `/api/admin/quotes/{id}` | Update quote status |
| DELETE | `/api/admin/quotes/{id}` | Delete quote |
| GET | `/api/admin/contacts` | Get all contacts |
| DELETE | `/api/admin/contacts/{id}` | Delete contact |
| GET/POST/PUT/DELETE | `/api/admin/services` | Manage services |
| GET/POST/PUT/DELETE | `/api/admin/portfolio` | Manage portfolio |

## 🚀 Deployment

### Backend Deployment
- Deploy to Render, Railway, or any Python hosting
- Configure environment variables
- Set `CORS_ORIGINS` to your frontend domain

### Frontend Deployment
- Deploy to Vercel, Netlify, or any static hosting
- Update `REACT_APP_BACKEND_URL` to your backend URL
- Build: `yarn build`

### Database
- Use MongoDB Atlas for cloud database
- Update `MONGO_URL` in backend `.env`

## 📝 Features Breakdown

### Homepage
- Dynamic hero section with gradient background
- Real-time service loading from database
- Statistics counter section
- Why Choose Us with compelling points
- Client testimonials
- Strong call-to-action sections

### Services Page
- Grid layout with all services
- Click to view detailed modals
- Smooth animations on hover
- Direct quote request links

### Portfolio Page
- Category filtering (All, Hoardings, Auto Ads, etc.)
- Masonry grid layout
- Image galleries in modals
- Responsive design

### Admin Dashboard
- Real-time statistics
- Lead status management (New → Contacted → Closed)
- Service CRUD operations with emoji icons
- Portfolio management with multiple images
- Responsive admin layout

## 🔧 Troubleshooting

### Backend not starting
```bash
tail -f /var/log/supervisor/backend.err.log
```

### Frontend not loading
```bash
tail -f /var/log/supervisor/frontend.err.log
```

### Database connection issues
```bash
sudo supervisorctl status mongodb
```

## 📄 License

This project is proprietary software for Sugo Advertising.

## 👥 Team

- **Developed by**: Emergent AI
- **Design**: Modern Advertising Agency Theme
- **Theme**: White & Red Professional

## 📞 Support

For any issues or questions:
- Email: support@sugoadvertising.com
- Phone: +91 98765 43210

---

**Built with ❤️ for Sugo Advertising**
