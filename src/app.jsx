import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import KidsZone from './pages/KidsZone';
import Games from './pages/Games';
import Videos from './pages/Videos';
import Creative from './pages/Creative';
import AdultsStore from './pages/AdultsStore';
import ParentZone from './pages/ParentZone';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/kids" element={<KidsZone />} />
      <Route path="/games" element={<Games />} />
      <Route path="/videos" element={<Videos />} />
      <Route path="/creative" element={<Creative />} />
      <Route path="/adults" element={<AdultsStore />} />
      <Route path="/parents" element={<ParentZone />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;