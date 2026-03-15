import { Typography, Container, Paper, Button, Box } from '@mui/material';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const DriverDashboard = () => {
  const { logout } = useContext(AuthContext);

  return (
    <Container sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" color="secondary" gutterBottom>
          Driver Dashboard
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Welcome, Driver. This is the foundation for your assigned routes.
        </Typography>
        <Button variant="contained" color="error" onClick={logout}>
          Logout
        </Button>
      </Paper>
    </Container>
  );
};

export default DriverDashboard;