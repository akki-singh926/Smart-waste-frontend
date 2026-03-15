import { AppBar, Toolbar, Typography, Button, Container, Box, useScrollTrigger } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // This hook makes the navbar background change on scroll
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });

  return (
    <AppBar 
      position="sticky" 
      elevation={trigger ? 4 : 0} 
      sx={{ 
        bgcolor: trigger ? 'rgba(255, 255, 255, 0.8)' : 'transparent',
        backdropFilter: 'blur(10px)',
        color: 'black',
        transition: '0.3s all ease-in-out'
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ py: 1 }}>
          <Typography 
            variant="h5" 
            onClick={() => navigate('/')}
            sx={{ flexGrow: 1, fontWeight: 900, color: '#2e7d32', cursor: 'pointer', letterSpacing: -1 }}
          >
            SMART<span style={{ color: '#1a202c' }}>WASH</span>
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            {!user ? (
              <>
                <Button color="inherit" onClick={() => navigate('/login')} sx={{ fontWeight: 600 }}>Login</Button>
                <Button 
                  variant="contained" 
                  onClick={() => navigate('/register')}
                  sx={{ bgcolor: '#1a202c', borderRadius: '8px', px: 3, '&:hover': { bgcolor: '#2d3748' } }}
                >
                  Sign Up
                </Button>
              </>
            ) : (
              <Button variant="outlined" color="error" onClick={logout}>Logout</Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;