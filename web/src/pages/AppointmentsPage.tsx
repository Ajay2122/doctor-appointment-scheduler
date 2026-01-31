import React, { useState } from 'react';
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Pagination,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentsApi } from '../api/appointments.api';
import { useAuth } from '../contexts/AuthContext';
import { AppointmentStatus, UserRole } from '../types';

const AppointmentsPage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | 'ALL'>('ALL');

  const { data, isLoading } = useQuery({
    queryKey: ['appointments', page, statusFilter],
    queryFn: () =>
      appointmentsApi.getAll({
        page,
        limit: 10,
        ...(user?.role === UserRole.PATIENT ? { patientId: user.id } : {}),
        ...(user?.role === UserRole.DOCTOR ? { doctorId: user.id } : {}),
        ...(statusFilter !== 'ALL' ? { status: statusFilter } : {}),
      }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: AppointmentStatus }) =>
      appointmentsApi.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => appointmentsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.PENDING:
        return 'warning';
      case AppointmentStatus.APPROVED:
        return 'success';
      case AppointmentStatus.CANCELLED:
        return 'error';
      case AppointmentStatus.COMPLETED:
        return 'info';
      default:
        return 'default';
    }
  };

  const handleStatusChange = (id: string, status: AppointmentStatus) => {
    updateMutation.mutate({ id, status });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Appointments</Typography>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Filter by Status</InputLabel>
          <Select
            value={statusFilter}
            label="Filter by Status"
            onChange={(e) => setStatusFilter(e.target.value as AppointmentStatus | 'ALL')}
          >
            <MenuItem value="ALL">All</MenuItem>
            <MenuItem value={AppointmentStatus.PENDING}>Pending</MenuItem>
            <MenuItem value={AppointmentStatus.APPROVED}>Approved</MenuItem>
            <MenuItem value={AppointmentStatus.CANCELLED}>Cancelled</MenuItem>
            <MenuItem value={AppointmentStatus.COMPLETED}>Completed</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>
                {user?.role === UserRole.PATIENT ? 'Doctor' : 'Patient'}
              </TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Notes</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.data.map((appointment) => (
              <TableRow key={appointment.id}>
                <TableCell>
                  {new Date(appointment.date).toLocaleString()}
                </TableCell>
                <TableCell>
                  {user?.role === UserRole.PATIENT
                    ? appointment.doctor?.name
                    : appointment.patient?.name}
                </TableCell>
                <TableCell>
                  <Chip
                    label={appointment.status}
                    color={getStatusColor(appointment.status) as any}
                    size="small"
                  />
                </TableCell>
                <TableCell>{appointment.notes || '-'}</TableCell>
                <TableCell>
                  {user?.role === UserRole.DOCTOR &&
                    appointment.status === AppointmentStatus.PENDING && (
                      <>
                        <Button
                          size="small"
                          color="success"
                          onClick={() =>
                            handleStatusChange(appointment.id, AppointmentStatus.APPROVED)
                          }
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() =>
                            handleStatusChange(appointment.id, AppointmentStatus.CANCELLED)
                          }
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  {user?.role === UserRole.PATIENT &&
                    appointment.status === AppointmentStatus.PENDING && (
                      <Button
                        size="small"
                        color="error"
                        onClick={() =>
                          handleStatusChange(appointment.id, AppointmentStatus.CANCELLED)
                        }
                      >
                        Cancel
                      </Button>
                    )}
                  {user?.role === UserRole.ADMIN && (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(appointment.id)}
                    >
                      <Delete />
                    </IconButton>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {data && data.meta.totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={data.meta.totalPages}
            page={page}
            onChange={(_, value) => setPage(value)}
          />
        </Box>
      )}
    </Box>
  );
};

export default AppointmentsPage;

