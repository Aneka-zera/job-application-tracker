import { useState } from 'react';
import { 
  TextField, 
  Button, 
  Stack, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  Paper,
  Typography
} from '@mui/material';

export default function JobForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    status: 'Applied',
    appliedDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>Add New Job Application</Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            label="Job Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
            fullWidth
          />
          <TextField
            label="Company"
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
            required
            fullWidth
          />
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={formData.status}
              label="Status"
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <MenuItem value="Applied">Applied</MenuItem>
              <MenuItem value="Interview">Interview</MenuItem>
              <MenuItem value="Offer">Offer</MenuItem>
              <MenuItem value="Rejected">Rejected</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Applied Date"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={formData.appliedDate}
            onChange={(e) => setFormData({...formData, appliedDate: e.target.value})}
            fullWidth
          />
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained">Save</Button>
            <Button onClick={onCancel}>Cancel</Button>
          </Stack>
        </Stack>
      </form>
    </Paper>
  );
}