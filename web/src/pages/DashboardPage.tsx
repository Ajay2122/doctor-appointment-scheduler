import React from 'react';
import { Typography, Box, Card, CardContent, Grid } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { appointmentsApi } from '../api/appointments.api';
import { UserRole } from '../types';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  const { data: appointmentsData } = useQuery({
    queryKey: ['appointments', 'dashboard'],
    queryFn: () =>
      appointmentsApi.getAll({
        ...(user?.role === UserRole.PATIENT ? { patientId: user.id } : {}),
        ...(user?.role === UserRole.DOCTOR ? { doctorId: user.id } : {}),
        limit: 5,
      }),
  });

  const pendingCount = appointmentsData?.data.filter(
    (apt) => apt.status === 'PENDING'
  ).length || 0;
  const approvedCount = appointmentsData?.data.filter(
    (apt) => apt.status === 'APPROVED'
  ).length || 0;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Welcome back, {user?.name}!
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Pending Appointments
              </Typography>
              <Typography variant="h4">{pendingCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Approved Appointments
              </Typography>
              <Typography variant="h4">{approvedCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Appointments
              </Typography>
              <Typography variant="h4">{appointmentsData?.meta.total || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;

