import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  createTheme,
  ThemeProvider,
  CssBaseline,
  TextField,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from '@mui/material';
import Navbar from './Navbar';

// 🎨 Same theme as Home
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#009688' },
    secondary: { main: '#ff7043' },
    background: { default: '#f0f4f8' },
  },
  typography: { fontFamily: 'Roboto, sans-serif' },
});

const waterFeatures = [
  {
    title: 'Monitor Real-Time Water Supply',
    description:
      'Get live data on water distribution and tank levels to ensure efficient supply management across the city.',
    image:
      'https://images.unsplash.com/photo-1581091012184-5c8af582ba6f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Detect Leaks Automatically',
    description:
      'Our IoT sensors can identify leaks in the system instantly, reducing water loss and saving resources.',
    image:
      'https://images.unsplash.com/photo-1509475826633-fed577a2c71b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Optimize Water Consumption',
    description:
      'Track and analyze consumption data to promote sustainable water usage and reduce wastage.',
    image:
      'https://images.unsplash.com/photo-1603398075819-7b54b82c255b?auto=format&fit=crop&w=1200&q=80',
  },
];

const WaterSupply = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    issue: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted successfully!');
    console.log(formData);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />

      {/* 🔹 Hero Section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '80vh',
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          textAlign: 'center',
          px: 3,
        }}
      >
        <Box
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.85)',
            p: 5,
            borderRadius: 3,
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
            maxWidth: 900,
          }}
        >
          <Typography
            variant="h3"
            gutterBottom
            sx={{
              background: 'linear-gradient(90deg, #009688, #ff7043)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 'bold',
            }}
          >
            Water Supply Management
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            gutterBottom
            sx={{ mb: 3 }}
          >
            Manage and monitor water distribution efficiently with real-time
            tracking, leak detection, and consumption optimization for a
            sustainable urban future.
          </Typography>
        </Box>
      </Box>

      {/* 🔹 Apply Form Section */}
      <Box sx={{ py: 8, px: { xs: 2, md: 6 }, bgcolor: '#fff' }}>
        <Typography
          variant="h4"
          color="primary"
          align="center"
          gutterBottom
          sx={{ fontWeight: 'bold', mb: 4 }}
        >
          Apply for Water Supply Service
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            maxWidth: 600,
            mx: 'auto',
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            p: 4,
            borderRadius: 3,
            boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
          }}
        >
          <TextField
            label="Full Name"
            name="name"
            fullWidth
            required
            margin="normal"
            value={formData.name}
            onChange={handleChange}
          />
          <TextField
            label="Address"
            name="address"
            fullWidth
            required
            margin="normal"
            value={formData.address}
            onChange={handleChange}
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            required
            margin="normal"
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            label="Describe Your Issue or Request"
            name="issue"
            multiline
            rows={4}
            fullWidth
            required
            margin="normal"
            value={formData.issue}
            onChange={handleChange}
          />
          <Box textAlign="center">
            <Button
              variant="contained"
              color="secondary"
              type="submit"
              size="large"
              sx={{ mt: 2, px: 5 }}
            >
              Submit Application
            </Button>
          </Box>
        </Box>
      </Box>

      {/* 🔹 Features Section */}
      <Box sx={{ py: 8, px: { xs: 2, md: 6 }, bgcolor: '#f9fafb' }}>
        <Typography
          variant="h4"
          color="primary"
          align="center"
          gutterBottom
          sx={{ fontWeight: 'bold', mb: 6 }}
        >
          Water Supply System Features
        </Typography>

        <Grid container spacing={4}>
          {waterFeatures.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                  height: '100%',
                  transition: 'transform 0.3s ease',
                  '&:hover': { transform: 'translateY(-10px)' },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={feature.image}
                  alt={feature.title}
                />
                <CardContent>
                  <Typography
                    variant="h6"
                    color="primary"
                    gutterBottom
                    sx={{ fontWeight: 'bold' }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </ThemeProvider>
  );
};

export default WaterSupply;
