import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  TextField,
  Button,
  MenuItem,
  Alert,
  Paper,
} from '@mui/material';
import { useMutation, useQuery } from '@tanstack/react-query';
import { appointmentsApi } from '../api/appointments.api';
import { usersApi } from '../api/users.api';

/** Minimum date/time for the picker (now, in local YYYY-MM-DDTHH:mm) – disables past */
function getMinDatetimeLocal(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const BookAppointmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const { data: doctors } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => usersApi.getDoctors(),
  });

  const mutation = useMutation({
    mutationFn: appointmentsApi.create,
    onSuccess: () => {
      navigate('/appointments');
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Failed to book appointment');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!doctorId || !date) {
      setError('Please fill in all required fields');
      return;
    }
    if (new Date(date).getTime() < Date.now()) {
      setError('Please select a future date and time');
      return;
    }

    mutation.mutate({
      doctorId,
      date: new Date(date).toISOString(),
      notes: notes || undefined,
    });
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Book Appointment
      </Typography>

      <Paper sx={{ p: 3, maxWidth: 600 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            select
            fullWidth
            label="Doctor"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
            sx={{ mb: 2 }}
          >
            {doctors?.map((doctor) => (
              <MenuItem key={doctor.id} value={doctor.id}>
                {doctor.name} - {doctor.email}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Date & Time"
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            inputProps={{ min: getMinDatetimeLocal() }}
            InputLabelProps={{
              shrink: true,
            }}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Notes (Optional)"
            multiline
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? 'Booking...' : 'Book Appointment'}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default BookAppointmentPage;

