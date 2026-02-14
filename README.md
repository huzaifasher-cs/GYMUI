# GYM Frontend - Run Instructions

## Prerequisites
- Node.js (v18 or higher recommended)
- Angular CLI (v17+)

## Installation
1. Navigate to the project directory:
   ```bash
   cd GYM-Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Development Server
Run the development server for a live preview:
```bash
ng serve
```
Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build
Build the project for production:
```bash
ng build
```
The build artifacts will be stored in the `dist/` directory.

## Features Implemented
- **Authentication**: Login, Register, Auth Guard, Auth Interceptor (JWT)
- **Pages**: Home, About, Contact, Classes, Membership Plans, Trainers, Dashboard
- **Design**: Fully responsive, TailwindCSS v3, Custom Animations, Gradients
- **Services**: Connected to Backend API (MembershipPlans, GymClasses, etc.)

## Configuration
- **API URL**: Update `src/app/services/auth.service.ts` and `src/app/services/gym.service.ts` if your backend URL changes (default: `https://localhost:7233/api`).
