import { useState } from 'react';
import { Container, TextField, Button, Typography, Paper, Box, MenuItem, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'DRIVER' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', formData);
      navigate('/login');
    } catch (error) {
      alert("Registration failed. Please check your details.");
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', display: 'flex', alignItems: 'center', 
      background: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)' 
    }}>
      <Container maxWidth="sm">
        <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight="700" align="center" gutterBottom>
            Join the Fleet
          </Typography>
          <Typography variant="body2" align="center" color="textSecondary" sx={{ mb: 4 }}>
            Create an account to start managing waste efficiently
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Full Name" required 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Email" type="email" required 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Password" type="password" required 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} />
              </Grid>
              <Grid item xs={12}>
                <TextField select fullWidth label="Your Role" value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}>
                  <MenuItem value="ADMIN">Administrator</MenuItem>
                  <MenuItem value="DRIVER">Field Driver</MenuItem>
                </TextField>
              </Grid>
            </Grid>
            <Button 
              fullWidth variant="contained" type="submit" color="success"
              sx={{ mt: 4, py: 1.5, fontWeight: 'bold', borderRadius: 2 }}
            >
              Create Account
            </Button>
            <Button fullWidth sx={{ mt: 1 }} onClick={() => navigate('/login')}>
              Back to Login
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RegisterPage;