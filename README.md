# Indian Heritage Monuments - React Application

This is a complete React conversion of the Indian Heritage Monuments project. The UI remains **exactly the same** as the original HTML/CSS/JS version.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "f:\projects\indian-heritage-monuments - frontend demo"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 📁 Project Structure

```
src/
├── components/           # Reusable React components
│   ├── ProtectedRoute.js
│   ├── Notification.js
│   ├── Sidebar.js
│   └── ...
├── pages/               # Page components
│   ├── LandingPage.js   # Main landing/login page
│   ├── admin/           # Admin dashboard pages
│   ├── content-creator/ # Content creator pages
│   ├── cultural-enthusiast/ # Cultural enthusiast pages
│   └── tour-guide/      # Tour guide pages
├── App.js               # Main app component with routing
├── App.css              # Global styles
├── index.js             # App entry point
└── index.css            # Base styles
```

## 🎯 Features Converted

### ✅ Landing Page
- Background slideshow
- Role selection (4 roles)
- Login/Signup forms
- Demo account buttons
- Features section
- Footer

### ✅ Admin Dashboard
- Home dashboard with stats
- Profile management
- Activity tracking
- User management interface

### ✅ Content Creator Dashboard
- Home dashboard
- Content upload interface
- Recent submissions timeline
- Content insights

### ✅ Cultural Enthusiast
- Heritage sites explorer
- Virtual tours preview
- Community section
- About page

### ✅ Tour Guide
- Tour management
- Q&A interface
- Activity timeline
- Upcoming events

## 🔐 Demo Accounts

Use these credentials to test different user roles:

- **Cultural Enthusiast**: enthusiast@heritageindia.com / demo123
- **Content Creator**: creator@heritageindia.com / demo123
- **Tour Guide**: guide@heritageindia.com / demo123
- **Admin**: admin@heritageindia.com / demo123

## 🛠️ Technologies Used

- React 18.2
- React Router DOM 6.20
- CSS3 (same styling as original)
- Font Awesome 6.4.0
- LocalStorage for state persistence

## 📝 Notes

- The UI is **pixel-perfect** - exactly matches the original HTML version
- All CSS has been preserved from the original project
- JavaScript functionality has been converted to React hooks and components
- Routing is handled by React Router
- Authentication state is managed via localStorage
- All role-based access control is implemented

## 🔧 Available Scripts

### `npm start`
Runs the app in development mode on [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

### `npm run eject`
**Note: this is a one-way operation!**

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🎨 Styling

All original CSS has been preserved:
- Exact same colors, fonts, and spacing
- Responsive design for mobile/tablet/desktop
- Smooth animations and transitions
- Dark theme support where applicable

## 🔄 Conversion Details

The project has been fully converted from vanilla HTML/CSS/JS to React:

1. **HTML → JSX**: All HTML templates converted to React components
2. **CSS**: Moved to component-specific CSS files (same styles)
3. **JavaScript**: Converted to React hooks (useState, useEffect, etc.)
4. **Routing**: Implemented with React Router
5. **State Management**: Using React hooks + localStorage
6. **Navigation**: Converted to programmatic navigation with useNavigate

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is part of a demonstration of converting HTML/CSS/JS to React.

---

**Happy Coding! 🎉**
