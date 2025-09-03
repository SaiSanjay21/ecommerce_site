# Patient Dashboard - React.js Application

## Overview
This is a React.js application built for displaying patient information and blood pressure trends for Jessica Taylor. The application features a modern, responsive design with interactive charts powered by Chart.js.

## Features
- **Patient Information Display**: Shows comprehensive patient details including name, contact information, and medical data
- **Blood Pressure Visualization**: Interactive line chart displaying systolic and diastolic readings over time
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations and hover effects
- **Error Handling**: Robust error handling with loading states and retry functionality
- **TypeScript Support**: Full TypeScript implementation for better code quality and development experience

## Technology Stack
- **React 18** with TypeScript
- **Chart.js** with react-chartjs-2 for data visualization
- **Axios** for API communication (prepared for real API integration)
- **CSS3** with modern styling techniques
- **Create React App** for project scaffolding

## Project Structure
```
src/
├── components/
│   ├── PatientDashboard.tsx     # Main dashboard component
│   ├── PatientDashboard.css     # Dashboard styles
│   ├── BloodPressureChart.tsx   # Chart component
├── services/
│   └── patientService.ts        # API service layer
├── App.tsx                      # Main app component
├── App.css                      # Global styles
└── index.tsx                    # App entry point
```

## Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Development Setup
1. **Extract the project files** from the zip archive
2. **Navigate to the project directory**:
   ```bash
   cd patient-dashboard
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Start the development server**:
   ```bash
   npm start
   ```
5. **Open your browser** and navigate to `http://localhost:3000`

### Production Build
1. **Create a production build**:
   ```bash
   npm run build
   ```
2. **Serve the build locally** (optional):
   ```bash
   npm install -g serve
   serve -s build
   ```

## Deployment Options

### Option 1: Static Hosting (Recommended)
The application can be deployed to any static hosting service:
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your repository or upload the build folder
- **GitHub Pages**: Upload the build contents to your repository
- **AWS S3**: Upload the build folder and configure for static website hosting

### Option 2: Traditional Web Server
Upload the contents of the `build` folder to your web server's public directory.

### Option 3: Docker Deployment
Create a Dockerfile for containerized deployment:
```dockerfile
FROM nginx:alpine
COPY build/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## API Integration
The application is currently configured with mock data for Jessica Taylor. To integrate with a real API:

1. **Update the base URL** in `src/services/patientService.ts`:
   ```typescript
   private baseURL = 'https://your-api-endpoint.com';
   ```

2. **Uncomment the actual API calls** and remove mock data implementations

3. **Add authentication** if required by your API

## File Submissions
Two zip files have been created for submission:

1. **`patient-dashboard-submission.zip`**: Complete source code (excluding node_modules and .git)
2. **`patient-dashboard-build.zip`**: Production build ready for deployment

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features
- Optimized production build with code splitting
- Compressed assets (gzip)
- Efficient re-rendering with React hooks
- Responsive images and layouts
- Smooth animations with CSS transitions

## Development Notes
- The application uses TypeScript for better development experience
- ESLint is configured for code quality
- The build process includes optimization and minification
- All components are fully responsive and accessible

## Support
For any questions or issues, please refer to the source code comments or contact the development team.

---

**Built with ❤️ using React.js and modern web technologies**