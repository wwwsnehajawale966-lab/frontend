import React, { createContext, useState, useEffect, useContext } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

const EmployeeContext = createContext();

export const useEmployeeContext = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployeeContext must be used within an EmployeeProvider');
  }
  return context;
};

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load employees from database
  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/employees`);
      if (!response.ok) {
        throw new Error('Failed to fetch employees');
      }
      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setError('Failed to load employees from database');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add employee to database
  const addEmployee = async (employeeData) => {
    try {
      setError(null);
      const response = await fetch(`${API_BASE_URL}/employees`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employeeData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add employee');
      }
      
      const newEmployee = await response.json();
      setEmployees(prev => [...prev, newEmployee]);
      return newEmployee;
    } catch (err) {
      setError('Failed to add employee to database');
      console.error('API Error:', err);
      throw err;
    }
  };

  // Update employee in database
  const updateEmployee = async (id, employeeData) => {
    try {
      setError(null);
      const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employeeData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update employee');
      }
      
      const updatedEmployee = await response.json();
      setEmployees(prev => prev.map(emp => emp.id === id ? updatedEmployee : emp));
      return updatedEmployee;
    } catch (err) {
      setError('Failed to update employee in database');
      console.error('API Error:', err);
      throw err;
    }
  };

  // Delete employee from database
  const deleteEmployee = async (id) => {
    try {
      setError(null);
      const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete employee');
      }
      
      setEmployees(prev => prev.filter(emp => emp.id !== id));
    } catch (err) {
      setError('Failed to delete employee from database');
      console.error('API Error:', err);
      throw err;
    }
  };

  // Load employees when provider mounts
  useEffect(() => {
    loadEmployees();
  }, []);

  const value = {
    employees,
    loading,
    error,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    loadEmployees
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};

export default EmployeeContext;
