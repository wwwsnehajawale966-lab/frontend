import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Fade
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  PersonAdd as AddIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useNavigate, useLocation } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';

const StyledPaper = styled(Paper)(({ theme }) => ({
  borderRadius: 16,
  background: 'linear-gradient(135deg, #ffeaa7 0%, #dfe6e9 100%)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  padding: theme.spacing(4),
  minHeight: '100vh',
}));

const EmployeeFormPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const employee = location.state?.employee;

  const handleBack = () => {
    navigate('/dashboard');
  };

  const handleFormClose = () => {
    navigate('/dashboard');
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #ffefd5 0%, #ffe4e1 50%, #e6e6fa 100%)',
      py: 2,
      px: 2
    }}>
      <Container maxWidth="md">
        <Fade in timeout={800}>
          <StyledPaper>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <Button
                startIcon={<BackIcon />}
                onClick={handleBack}
                sx={{
                  mr: 2,
                  color: '#2d3436',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.5)',
                  }
                }}
              >
                Back to Dashboard
              </Button>
              <Box sx={{ flex: 1, textAlign: 'center' }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#2d3436' }}>
                  {employee ? 'Edit Employee' : 'Add New Employee'}
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.8, color: '#636e72', mt: 1 }}>
                  {employee ? 'Update employee information' : 'Fill in the details to add a new team member'}
                </Typography>
              </Box>
            </Box>

            <EmployeeForm
              employee={employee}
              onClose={handleFormClose}
            />
          </StyledPaper>
        </Fade>
      </Container>
    </Box>
  );
};

export default EmployeeFormPage;
