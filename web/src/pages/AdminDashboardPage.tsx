import React from 'react';
import { Typography, Box, Card, CardContent, Grid } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { appointmentsApi } from '../api/appointments.api';
import { usersApi } from '../api/users.api';

const AdminDashboardPage: React.FC = () => {
  const { data: appointmentsData } = useQuery({
    queryKey: ['appointments', 'admin'],
    queryFn: () => appointmentsApi.getAll({ limit: 1000 }),
  });

  const { data: usersData } = useQuery({
    queryKey: ['users', 'admin'],
    queryFn: () => usersApi.getAll({ limit: 1000 }),
  });

  const stats = {
    totalUsers: usersData?.meta.total || 0,
    totalAppointments: appointmentsData?.meta.total || 0,
    pendingAppointments:
      appointmentsData?.data.filter((apt) => apt.status === 'PENDING').length || 0,
    approvedAppointments:
      appointmentsData?.data.filter((apt) => apt.status === 'APPROVED').length || 0,
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Users
              </Typography>
              <Typography variant="h4">{stats.totalUsers}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Appointments
              </Typography>
              <Typography variant="h4">{stats.totalAppointments}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Pending Appointments
              </Typography>
              <Typography variant="h4">{stats.pendingAppointments}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Approved Appointments
              </Typography>
              <Typography variant="h4">{stats.approvedAppointments}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboardPage;

