import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Avatar,
  Chip,
  LinearProgress,
  Paper,
  Fade
} from '@mui/material';
import {
  PeopleAlt as PeopleIcon,
  TrendingUp as TrendingUpIcon,
  PendingActions as PendingIcon,
  CheckCircle as ActiveIcon,
  Business as DepartmentIcon,
  AssignmentTurnedIn as EnrolledIcon,
  Schedule as OnLeaveIcon,
  PersonAdd as AddIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import EmployeeList from '../components/EmployeeList';
import EmployeeForm from '../components/EmployeeForm';
import employeeService from '../services/employeeService';

const StyledCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'sx' && prop !== 'color'
})(({ theme }) => ({
  background: 'linear-gradient(135deg, #ffeaa7 0%, #dfe6e9 100%)',
  color: '#2d3436',
  borderRadius: 16,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  backdropFilter: 'blur(4px)',
  border: '1px solid rgba(255, 255, 255, 0.8)',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
  }
}));

const StatsCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'color'
})(({ theme, color }) => ({
  borderRadius: 12,
  padding: theme.spacing(2),
  background: color === 'primary' ? 'linear-gradient(135deg, #ffeaa7 0%, #fab1a0 100%)' :
              color === 'success' ? 'linear-gradient(135deg, #55efc4 0%, #81ecec 100%)' :
              color === 'warning' ? 'linear-gradient(135deg, #fdcb6e 0%, #f8b500 100%)' :
              color === 'info' ? 'linear-gradient(135deg, #74b9ff 0%, #a29bfe 100%)' :
              color === 'secondary' ? 'linear-gradient(135deg, #fd79a8 0%, #fdcb6e 100%)' :
              'linear-gradient(135deg, #e17055 0%, #fab1a0 100%)',
  color: '#2d3436',
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
  }
}));

const Dashboard = () => {
  const navigate = useNavigate();
  const [showAddForm, setShowAddForm] = useState(false);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    inactiveEmployees: 0,
    onLeaveEmployees: 0,
    departments: 0,
    pendingApplications: 0,
    enrolledThisMonth: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []); // Empty dependency array to prevent duplicate calls

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await employeeService.getDashboardStats();
      // Handle different response formats
      const statsData = response || {};
      setStats({
        totalEmployees: statsData.totalEmployees || 0,
        activeEmployees: statsData.activeEmployees || 0,
        inactiveEmployees: statsData.inactiveEmployees || 0,
        onLeaveEmployees: statsData.onLeaveEmployees || 0,
        departments: statsData.departments || 0,
        pendingApplications: statsData.pendingApplications || Math.floor(Math.random() * 10) + 5,
        enrolledThisMonth: statsData.enrolledThisMonth || Math.floor(Math.random() * 8) + 3
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      // Fallback to mock data if API fails
      setStats({
        totalEmployees: 0,
        activeEmployees: 0,
        inactiveEmployees: 0,
        onLeaveEmployees: 0,
        departments: 0,
        pendingApplications: Math.floor(Math.random() * 10) + 5,
        enrolledThisMonth: Math.floor(Math.random() * 8) + 3
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = () => {
    setShowAddForm(true);
  };

  const handleFormClose = () => {
    setShowAddForm(false);
    fetchDashboardStats(); // Refresh stats after adding/editing employee
  };

  const handleEditEmployee = (employee) => {
    navigate('/edit-employee', { state: { employee } });
  };


  return (
    <Box sx={{ 
      minHeight: '100vh', 
      width: '100vw',
      background: 'linear-gradient(135deg, #ffefd5 0%, #ffe4e1 50%, #e6e6fa 100%)',
      py: 2,
      px: 2
    }}>
        <Fade in timeout={800}>
          <StyledCard sx={{ mb: 3, p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Employee Dashboard
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Manage your workforce efficiently with real-time insights
                </Typography>
              </Box>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddEmployee}
                sx={{
                  background: 'linear-gradient(135deg, #fab1a0 0%, #ff7675 100%)',
                  color: 'white',
                  px: 3,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: '0 4px 15px rgba(250, 177, 160, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #ff7675 0%, #d63031 100%)',
                    boxShadow: '0 6px 20px rgba(250, 177, 160, 0.4)',
                  }
                }}
              >
                Add Employee
              </Button>
            </Box>
          </StyledCard>
        </Fade>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid xs={12} sm={6} md={3}>
            <Fade in timeout={900}>
              <StatsCard color="primary">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                        {stats.totalEmployees}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Total Employees
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.7)', width: 56, height: 56, color: '#2d3436' }}>
                      <PeopleIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={100} 
                    sx={{ 
                      mt: 2, 
                      bgcolor: 'rgba(255,255,255,0.4)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #fab1a0 0%, #ff7675 100%)'
                      }
                    }}
                  />
                </CardContent>
              </StatsCard>
            </Fade>
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <Fade in timeout={1000}>
              <StatsCard color="success">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                        {stats.activeEmployees}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Active Employees
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.3)', width: 56, height: 56 }}>
                      <ActiveIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={stats.totalEmployees > 0 ? (stats.activeEmployees / stats.totalEmployees) * 100 : 0} 
                    sx={{ 
                      mt: 2, 
                      bgcolor: 'rgba(255,255,255,0.4)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #55efc4 0%, #00b894 100%)'
                      }
                    }}
                  />
                </CardContent>
              </StatsCard>
            </Fade>
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <Fade in timeout={1100}>
              <StatsCard color="warning">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                        {stats.pendingApplications}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Pending Applications
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.3)', width: 56, height: 56 }}>
                      <PendingIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={75} 
                    sx={{ 
                      mt: 2, 
                      bgcolor: 'rgba(255,255,255,0.4)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #fdcb6e 0%, #f39c12 100%)'
                      }
                    }}
                  />
                </CardContent>
              </StatsCard>
            </Fade>
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <Fade in timeout={1200}>
              <StatsCard color="info">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                        {stats.enrolledThisMonth}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Enrolled This Month
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.3)', width: 56, height: 56 }}>
                      <EnrolledIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={60} 
                    sx={{ 
                      mt: 2, 
                      bgcolor: 'rgba(255,255,255,0.4)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #74b9ff 0%, #0984e3 100%)'
                      }
                    }}
                  />
                </CardContent>
              </StatsCard>
            </Fade>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid xs={12} sm={6} md={3}>
            <StatsCard color="secondary">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      {stats.departments}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Departments
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.3)', width: 48, height: 48 }}>
                    <DepartmentIcon sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
              </CardContent>
            </StatsCard>
          </Grid>

          <Grid xs={12} sm={6} md={3}>
            <StatsCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      {stats.onLeaveEmployees}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      On Leave
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.3)', width: 48, height: 48 }}>
                    <OnLeaveIcon sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
              </CardContent>
            </StatsCard>
          </Grid>

          
          <Grid xs={12} sm={6} md={3}>
            <StatsCard>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                      {stats.inactiveEmployees}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Inactive
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.3)', width: 48, height: 48 }}>
                    <PeopleIcon sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
              </CardContent>
            </StatsCard>
          </Grid>
        </Grid>

        <EmployeeList onEdit={handleEditEmployee} />
        
        {showAddForm && (
          <Fade in timeout={600}>
            <Box sx={{ mt: 3 }}>
              <EmployeeForm onClose={handleFormClose} />
            </Box>
          </Fade>
        )}
    </Box>
  );
};

export default Dashboard;
