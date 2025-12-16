import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CustomCursor, CursorContext } from './components/CustomCursor';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { CursorType } from './types';

// Wrapper to handle AnimatePresence with Routes
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  const [cursorType, setCursorType] = useState<CursorType>('default');

  return (
    <CursorContext.Provider value={{ cursorType, setCursorType }}>
      <Router>
        <div className="bg-background min-h-screen text-text selection:bg-primary selection:text-black">
          <CustomCursor />
          <Navbar />
          <AnimatedRoutes />
        </div>
      </Router>
    </CursorContext.Provider>
  );
};

export default App;
