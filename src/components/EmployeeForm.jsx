import React, { useState, useEffect } from 'react';
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Grid,
  Typography,
  Paper,
  Divider,
  InputAdornment
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  Work as WorkIcon,
  CalendarToday as CalendarIcon,
  ToggleOn as StatusIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import employeeService from '../services/employeeService';

const StyledTextField = styled(TextField, {
  shouldForwardProp: (prop) => prop !== 'sx'
})(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    '&:hover fieldset': {
      borderColor: '#667eea',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
      borderWidth: 2,
    },
  },
}));

const StyledFormControl = styled(FormControl, {
  shouldForwardProp: (prop) => prop !== 'sx'
})(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    '&:hover fieldset': {
      borderColor: '#667eea',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
      borderWidth: 2,
    },
  },
}));

const EmployeeForm = ({ employee, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    hireDate: '',
    status: 'active'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setFormData(employee);
    }
  }, [employee]);

  const departments = [
    'Engineering',
    'Marketing',
    'Sales',
    'HR',
    'Finance',
    'Operations',
    'IT',
    'Customer Support'
  ];

  const positions = [
    'Manager',
    'Senior Developer',
    'Developer',
    'Junior Developer',
    'Designer',
    'Analyst',
    'Specialist',
    'Coordinator',
    'Assistant',
    'Director'
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.position) newErrors.position = 'Position is required';
    if (!formData.hireDate) newErrors.hireDate = 'Hire date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('Form submission started');
    console.log('Form data:', formData);
    
    if (validateForm()) {
      setLoading(true);
      try {
        // Use camelCase keys to match backend expectations
        const apiData = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          department: formData.department,
          position: formData.position,
          hireDate: formData.hireDate,
          status: formData.status
        };
        
        // Remove empty values that might cause validation errors
        Object.keys(apiData).forEach(key => {
          if (apiData[key] === '' || apiData[key] === null) {
            delete apiData[key];
          }
        });
        
        console.log('Sending API data:', apiData);
        
        if (employee) {
          console.log('Updating employee:', employee.id, apiData);
          await employeeService.updateEmployee(employee.id, apiData);
        } else {
          console.log('Creating new employee:', apiData);
          await employeeService.createEmployee(apiData);
        }
        console.log('Employee saved successfully');
        onClose();
      } catch (error) {
        console.error('Failed to save employee:', error);
        console.error('Error details:', error.response?.data || error.message);
        // You could add user-friendly error handling here
      } finally {
        setLoading(false);
      }
    } else {
      console.log('Form validation failed:', errors);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <Paper sx={{ 
      borderRadius: 16,
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
      p: 4
    }}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', mb: 1 }}>
              <PersonIcon sx={{ mr: 1, color: '#667eea' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#4a5568' }}>
                Personal Information
              </Typography>
            </Box>
          </Grid>
          <Grid xs={12} sm={6}>
            <Divider sx={{ mb: 2 }} />
          </Grid>

            <Grid xs={12} sm={6}>
              <StyledTextField
                fullWidth
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                error={!!errors.firstName}
                helperText={errors.firstName}
                placeholder="Enter first name"
                sx={{
                  '& .MuiInputLabel-root': {
                    transform: 'translate(14px, -1.5px) scale(0.75)'
                  }
                }}
              />
            </Grid>

            <Grid xs={12} sm={6}>
              <StyledTextField
                fullWidth
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                error={!!errors.lastName}
                helperText={errors.lastName}
                placeholder="Enter last name"
                sx={{
                  '& .MuiInputLabel-root': {
                    transform: 'translate(14px, -1.5px) scale(0.75)'
                  }
                }}
              />
            </Grid>

            <Grid xs={12} sm={6}>
              <Box sx={{ display: 'flex', alignItems: 'flex-end', mb: 1 }}>
                <EmailIcon sx={{ mr: 1, color: '#667eea' }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#4a5568' }}>
                  Contact Information
                </Typography>
              </Box>
            </Grid>
            <Grid xs={12} sm={6}>
              <Divider sx={{ mb: 2 }} />
            </Grid>

            <Grid xs={12} sm={6}>
              <StyledTextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                placeholder="Enter email address"
                sx={{
                  '& .MuiInputLabel-root': {
                    transform: 'translate(14px, -1.5px) scale(0.75)'
                  }
                }}
              />
            </Grid>

            <Grid xs={12} sm={6}>
              <StyledTextField
                fullWidth
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={!!errors.phone}
                helperText={errors.phone}
                placeholder="Enter phone number"
                sx={{
                  '& .MuiInputLabel-root': {
                    transform: 'translate(14px, -1.5px) scale(0.75)'
                  }
                }}
              />
            </Grid>

            <Grid xs={12} sm={6}>
              <Box sx={{ display: 'flex', alignItems: 'flex-end', mb: 1 }}>
                <BusinessIcon sx={{ mr: 1, color: '#667eea' }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#4a5568' }}>
                  Work Details
                </Typography>
              </Box>
            </Grid>
            <Grid xs={12} sm={6}>
              <Divider sx={{ mb: 2 }} />
            </Grid>

            <Grid xs={12} sm={6}>
              <StyledFormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  label="Department"
                  error={!!errors.department}
                >
                  <MenuItem value="">Select Department</MenuItem>
                  {departments.map(dept => (
                    <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                  ))}
                </Select>
                {errors.department && (
                  <Typography variant="caption" color="error" sx={{ mt: 1, ml: 2 }}>
                    {errors.department}
                  </Typography>
                )}
              </StyledFormControl>
            </Grid>

            <Grid xs={12} sm={6}>
              <StyledFormControl fullWidth>
                <InputLabel>Position</InputLabel>
                <Select
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  label="Position"
                  error={!!errors.position}
                >
                  <MenuItem value="">Select Position</MenuItem>
                  {positions.map(pos => (
                    <MenuItem key={pos} value={pos}>{pos}</MenuItem>
                  ))}
                </Select>
                {errors.position && (
                  <Typography variant="caption" color="error" sx={{ mt: 1, ml: 2 }}>
                    {errors.position}
                  </Typography>
                )}
              </StyledFormControl>
            </Grid>


            <Grid xs={12} sm={6}>
              <TextField
                fullWidth
                label="Hire Date"
                name="hireDate"
                type="date"
                value={formData.hireDate}
                onChange={handleChange}
                error={!!errors.hireDate}
                helperText={errors.hireDate}
                slotProps={{
                  inputLabel: { shrink: true },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarIcon sx={{ color: '#667eea' }} />
                      </InputAdornment>
                    ),
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 12,
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  }
                }}
              />
            </Grid>

            <Grid xs={12} sm={6}>
              <StyledFormControl fullWidth>
                <InputLabel>Employment Status</InputLabel>
                <Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  label="Employment Status"
                  startAdornment={
                    <InputAdornment position="start">
                      <StatusIcon sx={{ color: '#667eea', mr: 1 }} />
                    </InputAdornment>
                  }
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="on_leave">On Leave</MenuItem>
                  <MenuItem value="terminated">Terminated</MenuItem>
                </Select>
              </StyledFormControl>
            </Grid>
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4, pt: 2 }}>
              <Button
                onClick={onClose}
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  borderColor: '#667eea',
                  color: '#667eea',
                  '&:hover': {
                    borderColor: '#764ba2',
                    color: '#764ba2',
                  }
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                  }
                }}
              >
                {loading ? 'Saving...' : (employee ? 'Update Employee' : 'Add Employee')}
              </Button>
            </Box>
          </Grid>
        </form>
    </Paper>
  );
};

export default EmployeeForm;
