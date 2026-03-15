import { 
  Box, Button, Container, Typography, Grid, Card, Stack, 
  Avatar, useTheme, useMediaQuery, IconButton, Divider 
} from '@mui/material';
import { 
  LocalShipping, Analytics, LocationOn, Speed,
  Email, Phone, LinkedIn, Twitter, GitHub
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const features = [
    { title: "Real-time Tracking", desc: "Monitor bin levels via IoT sensors accurately.", icon: <LocationOn />, color: '#4caf50' },
    { title: "Smart Routing", desc: "AI-optimized paths for collection trucks.", icon: <LocalShipping />, color: '#2196f3' },
    { title: "Live Analytics", desc: "Data-driven waste generation insights.", icon: <Analytics />, color: '#ff9800' },
    { title: "High Speed", desc: "Instant notifications for fleet alerts.", icon: <Speed />, color: '#f44336' },
  ];

  return (
    <Box sx={{ bgcolor: '#ffffff' }}>
      {/* Hero Section */}
      <Box sx={{ 
        position: 'relative', 
        minHeight: isMobile ? 'auto' : '85vh', 
        display: 'flex', alignItems: 'center',
        pt: isMobile ? 8 : 0, pb: isMobile ? 8 : 0,
        background: 'radial-gradient(circle at top right, #e8f5e9 0%, #ffffff 50%)'
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: isMobile ? 'center' : 'left' }}>
                <Typography variant="overline" sx={{ fontWeight: 800, color: '#2e7d32', letterSpacing: 2 }}>
                  The Future of Urban Sanitation
                </Typography>
                <Typography variant="h1" sx={{ fontWeight: 900, fontSize: isMobile ? '2.5rem' : '4rem', lineHeight: 1.1, mt: 2, mb: 3, color: '#1a202c' }}>
                  Smart Waste <br />
                  <span style={{ color: '#2e7d32' }}>Management</span> Made Simple.
                </Typography>
                <Typography variant="h6" sx={{ color: '#4a5568', mb: 4, fontWeight: 400, maxWidth: '500px', mx: isMobile ? 'auto' : 0 }}>
                  A cloud-based ecosystem designed to reduce carbon footprint through AI-driven collection routes and real-time monitoring.
                </Typography>
                <Stack direction={isMobile ? 'column' : 'row'} spacing={2} justifyContent={isMobile ? 'center' : 'flex-start'}>
                  <Button variant="contained" size="large" onClick={() => navigate('/login')} sx={{ px: 4, py: 2, borderRadius: '12px', bgcolor: '#2e7d32', textTransform: 'none' }}>
                    Launch Dashboard
                  </Button>
                  <Button variant="outlined" size="large" onClick={() => navigate('/register')} sx={{ px: 4, py: 2, borderRadius: '12px', border: '2px solid #2e7d32', color: '#2e7d32', textTransform: 'none' }}>
                    Join the Fleet
                  </Button>
                </Stack>
              </Box>
            </Grid>
            {!isMobile && (
              <Grid item xs={12} md={6}>
  <Box 
    component="img"
    src="https://tse3.mm.bing.net/th/id/OIP.aCYbv-xFsu2ACCPGx4K4OwHaEY?rs=1&pid=ImgDetMain&o=7&rm=3"
    alt="Smart Waste Collection"
    sx={{ 
      width: '100%', 
      borderRadius: '30px', 
      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
      transform: isMobile ? 'none' : 'perspective(1000px) rotateY(-5deg)', // Adds a slight 3D depth
      transition: 'transform 0.3s ease',
      '&:hover': {
        transform: 'perspective(1000px) rotateY(0deg)'
      }
    }} 
  />
</Grid>
            )}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container sx={{ py: 12 }}>
        <Typography variant="h3" align="center" fontWeight="800" sx={{ fontSize: isMobile ? '2rem' : '3rem' }}>Powerful Features</Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {features.map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ p: 4, height: '100%', borderRadius: '24px', border: '1px solid #f0f0f0', '&:hover': { transform: 'translateY(-10px)', transition: '0.3s' } }}>
                <Avatar sx={{ bgcolor: `${item.color}15`, color: item.color, mb: 3 }}>{item.icon}</Avatar>
                <Typography variant="h6" fontWeight="700">{item.title}</Typography>
                <Typography variant="body2" color="textSecondary">{item.desc}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer Section */}
      <Box sx={{ bgcolor: '#1a202c', color: '#cbd5e0', pt: 8, pb: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 900, mb: 2 }}>SMART<span style={{ color: '#4caf50' }}>WASTE</span></Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.8 }}>Revolutionizing urban sanitation through technology and data.</Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <IconButton size="small" sx={{ color: 'inherit' }}><LinkedIn /></IconButton>
                <IconButton size="small" sx={{ color: 'inherit' }}><Twitter /></IconButton>
                <IconButton size="small" sx={{ color: 'inherit' }}><GitHub /></IconButton>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: isMobile ? 'left' : 'center' }}>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>Contact Us</Typography>
              <Typography variant="body2">support@smartwaste.com</Typography>
              <Typography variant="body2">+1 (555) 000-1234</Typography>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: isMobile ? 'left' : 'right' }}>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>Address</Typography>
              <Typography variant="body2">123 Innovation Drive, Eco City, SC 45678</Typography>
            </Grid>
          </Grid>
          <Divider sx={{ my: 4, borderColor: '#2d3748' }} />
          <Typography variant="body2" align="center">© {new Date().getFullYear()} SmartWaste Management Systems.</Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;