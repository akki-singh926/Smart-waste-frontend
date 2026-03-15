import { useState, useContext } from 'react';
import { 
  Container, TextField, Button, Typography, Paper, Box, 
  InputAdornment, IconButton, Link 
} from '@mui/material';
import { Visibility, VisibilityOff, Email } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', credentials);
      login(response.data.token, response.data.role);
    } catch (error) {
      alert("Invalid credentials. Please try again.");
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', display: 'flex', alignItems: 'center', 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' 
    }}>
      <Container maxWidth="xs">
        <Paper elevation={6} sx={{ p: 4, borderRadius: 3, textAlign: 'center' }}>
          <Typography variant="h4" fontWeight="700" color="primary" gutterBottom>
            SmartWaste
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Management System Portal
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth label="Email Address" margin="normal" variant="outlined"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start"><Email color="action" /></InputAdornment>
                  ),
                },
              }}
              onChange={(e) => setCredentials({...credentials, email: e.target.value})}
            />
            <TextField
              fullWidth label="Password" type={showPassword ? 'text' : 'password'} 
              margin="normal" variant="outlined"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            />
            <Button 
              fullWidth variant="contained" type="submit" size="large"
              sx={{ mt: 3, mb: 2, py: 1.5, fontWeight: 'bold', borderRadius: 2 }}
            >
              Sign In
            </Button>
            <Typography variant="body2">
              Don't have an account? {' '}
              <Link component="button" variant="body2" onClick={() => navigate('/register')}>
                Register here
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;