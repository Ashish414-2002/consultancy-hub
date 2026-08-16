# West Bengal College Consultancy Website

A complete, modern, and responsive college consultancy website for West Bengal colleges.

## Features

### Frontend
- ✅ Responsive design (mobile-first)
- ✅ Modern UI with Tailwind CSS
- ✅ Animated hero section
- ✅ College search and filter
- ✅ College listing with cards
- ✅ Student testimonials
- ✅ FAQ section
- ✅ Contact form
- ✅ Dark mode toggle
- ✅ WhatsApp floating button
- ✅ User authentication (login/register)

### Backend
- ✅ REST API with Express.js
- ✅ MongoDB with Mongoose
- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ CORS enabled
- ✅ Helmet security
- ✅ Rate limiting

### Database Models
- User (student/admin)
- College
- Department
- Application
- Review
- Notification
- Contact Message

## Tech Stack

**Frontend:**
- HTML5
- Tailwind CSS
- JavaScript (ES6+)
- Font Awesome
- Chart.js (for analytics)

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- Helmet for security
- CORS

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)

### Installation

1. **Clone or download the project**
   ```bash
   cd "New folder (2)"
   ```

2. **Set up Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/wb_college_consultancy
   JWT_SECRET=your_jwt_secret_key_here
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   ```

4. **Seed the Database** (optional, adds 25+ colleges)
   ```bash
   node seed/seedColleges.js
   ```

5. **Start the Backend Server**
   ```bash
   npm start
   ```

6. **Open Frontend**
   Open `frontend/index.html` in your browser, or serve it with a static server:
   ```bash
   # From frontend directory
   npx serve .
   ```

## Project Structure

```
New folder (2)/
├── backend/
│   ├── config/
│   │   ├── database.js       # MongoDB connection
│   │   └── cloudinary.js     # Cloudinary config
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── collegeController.js
│   │   ├── applicationController.js
│   │   └── reviewController.js
│   ├── middleware/
│   │   ├── auth.js           # JWT middleware
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── College.js
│   │   ├── Department.js
│   │   ├── Application.js
│   │   ├── Review.js
│   │   ├── Notification.js
│   │   └── ContactMessage.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── collegeRoutes.js
│   │   ├── applicationRoutes.js
│   │   └── reviewRoutes.js
│   ├── seed/
│   │   └── seedColleges.js   # Seed script for 25+ colleges
│   ├── .env
│   ├── package.json
│   └── server.js             # Entry point
└── frontend/
    ├── index.html
    └── app.js
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Colleges
- `GET /api/colleges` - Get all colleges (with pagination & search)
- `GET /api/colleges/:id` - Get college by ID
- `POST /api/colleges` - Create college (admin only)
- `PUT /api/colleges/:id` - Update college (admin only)
- `DELETE /api/colleges/:id` - Delete college (admin only)

### Applications
- `POST /api/applications` - Create application (protected)
- `GET /api/applications` - Get user applications (protected)
- `GET /api/applications/all` - Get all applications (admin only)
- `PUT /api/applications/:id` - Update application status (admin only)

### Reviews
- `POST /api/reviews` - Create review (protected)
- `GET /api/reviews/college/:collegeId` - Get reviews for college
- `PUT /api/reviews/:id/like` - Like a review (protected)

## Usage

### For Students
1. Register/Login
2. Browse colleges
3. Search and filter
4. View college details
5. Apply to colleges
6. Track applications

### For Admins
1. Login as admin
2. Manage colleges (CRUD)
3. Manage applications
4. View analytics

## Default Colleges Seeded

The seed script adds 25+ West Bengal colleges including:
- IIT Kharagpur
- IIEST Shibpur
- Jadavpur University
- NIT Durgapur
- KGEC, Kalyani
- Heritage Institute of Technology
- And many more...

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, contact info@wbcollegeconsultancy.com or use the WhatsApp chat button.
