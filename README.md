# 🍬 Sweet Shop Management System

A production-ready, full-stack Sweet Shop Management System built with **Test-Driven Development (TDD)** methodology. This application features a Node.js/Express backend with PostgreSQL, and a React frontend with modern tooling.

[![CI/CD Pipeline](https://github.com/yourusername/sweet-shop/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/sweet-shop/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🌟 Features

### Customer Features
- 🔐 **User Authentication** - Secure login/registration with JWT tokens
- 🍫 **Browse Sweets** - View all available sweets with filtering and search
- 🛒 **Purchase Sweets** - Buy sweets with real-time inventory updates
- 📱 **Responsive Design** - Beautiful UI that works on all devices

### Admin Features
- 📊 **Dashboard** - Overview of inventory and sales statistics
- ➕ **Manage Products** - Create, update, and delete sweets
- 📦 **Inventory Management** - Restock items and track quantities
- 👥 **Role-Based Access** - Separate permissions for users and admins

### Technical Features
- 🔄 **Refresh Token Rotation** - Secure token management with automatic refresh
- 🚦 **Rate Limiting** - Protection against brute force attacks
- 📝 **Input Validation** - Zod-based schema validation
- 🧪 **Comprehensive Testing** - TDD approach with high test coverage
- 🐳 **Docker Support** - Easy deployment with Docker Compose
- 🔧 **CI/CD Pipeline** - Automated testing and deployment with GitHub Actions

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js 20 | Runtime environment |
| Express 4.18 | Web framework |
| TypeScript 5.3 | Type safety |
| PostgreSQL 16 | Database |
| Prisma 5.7 | ORM |
| JWT | Authentication |
| Zod | Validation |
| Jest | Testing |
| Supertest | API testing |

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| Vite 5 | Build tool |
| TypeScript 5.3 | Type safety |
| React Query v5 | Server state management |
| Zustand 4.4 | Client state management |
| Tailwind CSS 3.4 | Styling |
| React Router 6 | Routing |
| Vitest | Testing |
| React Testing Library | Component testing |

## 📁 Project Structure

```
sweet-shop/
├── backend/                    # Backend API
│   ├── prisma/                 # Database schema & migrations
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── config/             # Configuration
│   │   ├── controllers/        # Request handlers
│   │   ├── middleware/         # Express middleware
│   │   ├── repositories/       # Data access layer
│   │   ├── routes/             # API routes
│   │   ├── services/           # Business logic
│   │   ├── types/              # TypeScript types
│   │   ├── utils/              # Utilities
│   │   ├── app.ts              # Express app
│   │   └── server.ts           # Server entry
│   ├── __tests__/              # Tests
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                   # Frontend application
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── admin/          # Admin components
│   │   │   ├── auth/           # Auth components
│   │   │   ├── layout/         # Layout components
│   │   │   ├── sweets/         # Sweet components
│   │   │   └── ui/             # UI primitives
│   │   ├── hooks/              # Custom hooks
│   │   ├── lib/                # Libraries & config
│   │   ├── pages/              # Page components
│   │   ├── store/              # Zustand stores
│   │   ├── types/              # TypeScript types
│   │   ├── App.tsx             # Main app
│   │   └── main.tsx            # Entry point
│   ├── __tests__/              # Tests
│   ├── Dockerfile
│   └── package.json
│
├── .github/workflows/          # CI/CD pipelines
├── docker-compose.yml          # Docker orchestration
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 20.0.0
- **npm** >= 10.0.0
- **PostgreSQL** >= 16 (or use Docker)
- **Docker & Docker Compose** (optional)

### Option 1: Docker Setup (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sweet-shop.git
   cd sweet-shop
   ```

2. **Start with Docker Compose**
   ```bash
   docker-compose up -d
   ```

3. **Run database migrations**
   ```bash
   docker-compose exec backend npx prisma migrate deploy
   docker-compose exec backend npx prisma db seed
   ```

4. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/api/health

### Option 2: Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sweet-shop.git
   cd sweet-shop
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your database credentials
   npx prisma migrate dev
   npx prisma db seed
   npm run dev
   ```

3. **Setup Frontend** (new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/sweetshop?schema=public
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

## 📝 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/auth/me` | Get current user |

### Sweets Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/sweets` | Get all sweets (paginated) | Optional |
| GET | `/api/sweets/:id` | Get sweet by ID | Optional |
| GET | `/api/sweets/search?q=` | Search sweets | Optional |
| POST | `/api/sweets` | Create sweet | Admin |
| PUT | `/api/sweets/:id` | Update sweet | Admin |
| DELETE | `/api/sweets/:id` | Delete sweet | Admin |

### Purchase Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/purchases` | Purchase sweet | User |
| POST | `/api/purchases/restock` | Restock sweet | Admin |
| GET | `/api/purchases` | Get purchase history | User |

## 🧪 Testing

### Backend Tests
```bash
cd backend

# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Frontend Tests
```bash
cd frontend

# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 🔒 Default Accounts

After seeding the database, the following accounts are available:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@sweetshop.com | admin123 |
| User | user@sweetshop.com | user123 |

## 🤖 My AI Usage

### Tools Used
- **GitHub Copilot (Claude Opus 4.5)** - Primary AI assistant for code generation and architecture decisions

### How AI Assisted Development

1. **Project Architecture**
   - AI helped design the clean architecture pattern (Controllers → Services → Repositories)
   - Suggested optimal folder structure for monorepo setup
   - Recommended appropriate technologies for each layer

2. **TDD Workflow**
   - Generated comprehensive test files following Red → Green → Refactor methodology
   - Created test utilities and mock factories for consistent testing
   - Suggested edge cases and boundary conditions to test

3. **Code Generation**
   - Generated boilerplate code for Express routes, controllers, and middleware
   - Created React components with TypeScript interfaces
   - Built custom hooks for React Query integration
   - Developed Zustand store with TypeScript types

4. **Documentation**
   - Generated API documentation with endpoint descriptions
   - Created comprehensive README with setup instructions
   - Added inline code comments for complex logic

5. **Configuration**
   - Set up ESLint, Prettier, and TypeScript configurations
   - Configured Jest and Vitest for testing
   - Created Docker and docker-compose files
   - Set up GitHub Actions CI/CD pipeline

### Prompts Used

Key prompts that guided development:
- "Create a complete, production-ready Sweet Shop Management System with TDD approach"
- Request included specifications for Node.js + Express + PostgreSQL + Prisma backend
- Request included specifications for React + Vite + TypeScript + React Query + Zustand frontend
- Emphasized comprehensive testing with Jest/Supertest and Vitest/RTL
- Required Docker setup, CI/CD, pagination, rate limiting, and refresh token rotation

### AI Contribution Percentage
- **~85% AI-generated** - Most of the initial codebase was generated with AI assistance
- **~15% Human review** - Code review, adjustments, and customizations

### What Worked Well
- Clean separation of concerns with AI-suggested architecture
- Comprehensive test coverage from the start
- Consistent code style across the project
- Well-documented API endpoints

### Areas for Human Review
- Security configurations should be audited by security professionals
- Database queries may need optimization for production scale
- Environment-specific configurations need manual verification
- Business logic may need adjustment based on actual requirements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Follow the TDD workflow:
   - Write failing tests first (RED)
   - Implement code to pass tests (GREEN)
   - Refactor if needed (REFACTOR)
4. Commit your changes (`git commit -m 'feat: add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check existing documentation
- Review the test files for usage examples

---

Made with ❤️ and 🍬
