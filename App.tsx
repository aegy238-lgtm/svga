
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import FileView from './pages/FileView';
import Legal from './pages/Legal';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/signup" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/file/:id" element={<FileView />} />
            <Route path="/tos" element={<Legal />} />
            <Route path="/privacy" element={<Legal />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
