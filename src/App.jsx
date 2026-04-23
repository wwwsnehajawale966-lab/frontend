import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import EmployeeFormPage from './pages/EmployeeFormPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-employee" element={<EmployeeFormPage />} />
        <Route path="/edit-employee" element={<EmployeeFormPage />} />
      </Routes>
    </Router>
  );
}

export default App
