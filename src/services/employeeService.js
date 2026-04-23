import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/employees';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Transform frontend field names to backend field names
const transformEmployeeData = (frontendData) => {
  return {
    firstName: frontendData.firstName || frontendData.first_name,
    lastName: frontendData.lastName || frontendData.last_name,
    email: frontendData.email,
    phone: frontendData.phone,
    department: frontendData.department,
    position: frontendData.position,
    hireDate: frontendData.hireDate || frontendData.hire_date,
    status: frontendData.status
  };
};

// Transform backend field names to frontend field names
const transformBackendData = (backendData) => {
  return {
    id: backendData.id,
    firstName: backendData.firstName || backendData.first_name,
    lastName: backendData.lastName || backendData.last_name,
    email: backendData.email,
    phone: backendData.phone,
    department: backendData.department,
    position: backendData.position,
    hireDate: backendData.hireDate || backendData.hire_date,
    status: backendData.status
  };
};

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    
    // Handle specific error cases
    if (error.response?.status === 400) {
      console.error('Validation Error:', error.response.data.details);
    } else if (error.response?.status === 404) {
      console.error('Resource not found');
    } else if (error.response?.status === 500) {
      console.error('Server error');
    }
    
    return Promise.reject(error);
  }
);

const employeeService = {
  // Get dashboard statistics
  getDashboardStats: async () => {
    try {
      const response = await api.get('/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },

  // Get all employees with pagination and filtering
  getAllEmployees: async (params = {}) => {
    try {
      const response = await api.get('/', { params });
      console.log('API: Raw backend data:', response.data);
      
      // Transform backend data to frontend format
      const frontendData = Array.isArray(response.data) 
        ? response.data.map(emp => transformBackendData(emp))
        : Array.isArray(response.data?.employees)
        ? response.data.employees.map(emp => transformBackendData(emp))
        : [];
      
      console.log('API: Transformed frontend data:', frontendData);
      return frontendData;
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  },

  // Get single employee by ID
  getEmployeeById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching employee:', error);
      throw error;
    }
  },

  // Create new employee
  createEmployee: async (employeeData) => {
    try {
      console.log('API: Creating employee with frontend data:', employeeData);
      
      // Transform frontend data to backend format
      const backendData = transformEmployeeData(employeeData);
      console.log('API: Transformed backend data:', backendData);
      console.log('API: Data keys:', Object.keys(backendData));
      console.log('API: Data values:', Object.values(backendData));
      
      const response = await api.post('/', backendData);
      console.log('API: Create employee response:', response.data);
      console.log('API: Response status:', response.status);
      
      // Transform response back to frontend format
      const frontendResponse = transformBackendData(response.data);
      return frontendResponse;
    } catch (error) {
      console.error('API: Error creating employee:', error);
      console.error('API: Error response:', error.response?.data);
      console.error('API: Error status:', error.response?.status);
      console.error('API: Full error:', error);
      throw error;
    }
  },

  // Update employee
  updateEmployee: async (id, employeeData) => {
    try {
      console.log('API: Updating employee with frontend data:', employeeData);
      
      // Transform frontend data to backend format
      const backendData = transformEmployeeData(employeeData);
      console.log('API: Transformed backend data for update:', backendData);
      
      const response = await api.put(`/${id}`, backendData);
      console.log('API: Update employee response:', response.data);
      
      // Transform response back to frontend format
      const frontendResponse = transformBackendData(response.data);
      return frontendResponse;
    } catch (error) {
      console.error('API: Error updating employee:', error);
      console.error('API: Error response:', error.response?.data);
      throw error;
    }
  },

  // Delete employee
  deleteEmployee: async (id) => {
    try {
      await api.delete(`/${id}`);
      return { message: 'Employee deleted successfully' };
    } catch (error) {
      console.error('Error deleting employee:', error);
      throw error;
    }
  },

  // Update employee status
  updateEmployeeStatus: async (id, status) => {
    try {
      const response = await api.patch(`/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating employee status:', error);
      throw error;
    }
  },

  // Get employees by department
  getEmployeesByDepartment: async (department) => {
    try {
      const response = await api.get(`/department/${department}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching employees by department:', error);
      throw error;
    }
  },

  // Get all departments
  getDepartments: async () => {
    try {
      const response = await api.get('/departments');
      return response.data;
    } catch (error) {
      console.error('Error fetching departments:', error);
      throw error;
    }
  },

  // Search employees (using query params)
  searchEmployees: async (searchParams) => {
    try {
      const response = await api.get('/', { params: searchParams });
      return response.data;
    } catch (error) {
      console.error('Error searching employees:', error);
      throw error;
    }
  }
};

export default employeeService;