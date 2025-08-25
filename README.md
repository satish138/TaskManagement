# Task Management System

A full-stack task management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring role-based access control and task management capabilities.

## Features

### User Management
- **Role-based Authentication**: Admin and User roles
- **User Registration**: New users can create accounts
- **Admin**: Can view and manage all tasks, assign tasks to users
- **User**: Can view and manage only their own tasks
- **Simple Login**: Dropdown-based user selection for development

### Task Management
- **Task Creation**: Create tasks with heading and description
- **Status Tracking**: TO_DO → IN_PROGRESS → DONE workflow
- **Date Tracking**: Automatic date updates when status changes
- **Task Assignment**: Admin can assign tasks to specific users
- **Task Details**: Full task information view with all metadata

### UI Features
- **Responsive Design**: Works on desktop and mobile devices
- **Modern Interface**: Clean, intuitive user interface
- **Real-time Updates**: Status changes reflect immediately
- **Role-based Views**: Different interfaces for admin and users

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing
- **express-validator** - Input validation

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
Task Management/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   └── App.jsx         # Main app component
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Authentication middleware
│   └── server.js          # Main server file
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```env
MONGODB_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

### Default Users
The system comes with pre-seeded users:

- **Admin User**
  - Username: `admin`
  - Password: `password123`
  - Role: Admin (can manage all tasks)

- **Regular Users**
  - Username: `user1`, `user2`, `user3`
  - Password: `password123`
  - Role: User (can manage only their own tasks)

### Features by Role

#### Admin Dashboard
- View all tasks in the system
- Create new tasks
- Assign tasks to any user
- Update status of any task
- Delete any task
- View detailed task information

#### User Dashboard
- View only tasks created by them
- Create new tasks for themselves
- Update status of their own tasks
- View detailed task information

### Task Status Flow
1. **TO_DO** - Initial status when task is created
2. **IN_PROGRESS** - Task is being worked on (sets inProgressDate)
3. **DONE** - Task is completed (sets completionDate)

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/seed` - Seed default users
- `GET /api/auth/users` - Get all users (admin only)
- `GET /api/auth/profile` - Get current user profile
- `PUT /api/auth/profile` - Update current user profile

### Tasks
- `GET /api/tasks` - Get tasks (filtered by user role)
- `GET /api/tasks/stats` - Get task statistics
- `GET /api/tasks/:id` - Get specific task
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/:id/status` - Update task status
- `PUT /api/tasks/:id` - Update task (admin only)
- `DELETE /api/tasks/:id` - Delete task (admin only)

## Development

### Adding New Features
1. Backend: Add routes in `server/routes/`
2. Frontend: Add components in `client/src/components/`
3. Update models if needed in `server/models/`

### Database Schema

#### User Model
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: 'admin', 'user'),
  createdAt: Date
}
```

#### Task Model
```javascript
{
  heading: String (required),
  description: String (optional),
  status: String (enum: 'TO_DO', 'IN_PROGRESS', 'DONE'),
  createdBy: ObjectId (ref: User),
  assignedTo: ObjectId (ref: User),
  createdDate: Date,
  inProgressDate: Date,
  completionDate: Date
}
```

## Future Enhancements

### Phase 2 Features
- User management CRUD operations
- Advanced authentication with refresh tokens
- Task filtering and search functionality
- Project management
- Sprint planning
- Client dashboards
- File attachments
- Task comments
- Email notifications

### Technical Improvements
- Input validation and sanitization
- Error handling middleware
- Logging system
- Unit and integration tests
- Docker containerization
- CI/CD pipeline
- Performance optimization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
