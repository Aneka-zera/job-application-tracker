import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getJobs, createJob, deleteJob } from '../services/api';
import JobForm from '../components/JobForm';
import JobList from '../components/JobList';
import { Button, Typography, Container, Box, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await getJobs();
        setJobs(data);
        setError(null);
      } catch (error) {
        console.error('Failed to fetch jobs', error);
        setError(error.response?.data?.message || 'Failed to load jobs');
        
        if (error.response?.status === 401) {
          logout();
          navigate('/login');
        }
      }
    };
    fetchJobs();
  }, [logout, navigate]);

  const handleAddJob = async (jobData) => {
    try {
      const { data } = await createJob(jobData);
      setJobs([data, ...jobs]);
      setShowForm(false);
      setError(null);
    } catch (error) {
      console.error('Failed to create job', error);
      setError(error.response?.data?.message || 'Failed to create job');
    }
  };

  const handleDeleteJob = async (id) => {
    try {
      await deleteJob(id);
      setJobs(jobs.filter(job => job.id !== id));
      setError(null);
    } catch (error) {
      console.error('Failed to delete job', error);
      setError(error.response?.data?.message || 'Failed to delete job');
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" gutterBottom>
            Job Applications {user?.name && `for ${user.name}`}
          </Typography>
          <Button 
            variant="outlined" 
            onClick={logout}
          >
            Logout
          </Button>
        </Box>
        
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}
        
        <Button 
          variant="contained" 
          onClick={() => setShowForm(true)}
          sx={{ mb: 3 }}
        >
          Add New Job
        </Button>

        {showForm && (
          <JobForm 
            onSubmit={handleAddJob} 
            onCancel={() => setShowForm(false)} 
          />
        )}
        <JobList jobs={jobs} onDelete={handleDeleteJob} />
      </Box>
    </Container>
  );
}