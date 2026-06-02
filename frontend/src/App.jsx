import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Navbar from './components/Navbar';
import ReportsPage from './pages/ReportsPage';
import CreateReportPage from './pages/CreateReportPage';
import ProjectsPage from './pages/ProjectsPage';
import GraphPage from './pages/GraphPage';

const Home = () => (
  <div style={{ padding: '2rem' }}>
    <h1>Research & Actionable Projects MVP</h1>
    <p>Welcome to the platform where research meets real-world action.</p>
  </div>
);

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/reports/new" element={<CreateReportPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/graph" element={<GraphPage />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
