import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper,
  Chip,
  IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const statusColors = {
  Applied: 'primary',
  Interview: 'secondary',
  Offer: 'success',
  Rejected: 'error'
};

export default function JobList({ jobs, onDelete }) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Company</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Applied Date</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id}>
              <TableCell>{job.title}</TableCell>
              <TableCell>{job.company}</TableCell>
              <TableCell>
                <Chip 
                  label={job.status} 
                  color={statusColors[job.status] || 'default'} 
                />
              </TableCell>
              <TableCell>
                {new Date(job.appliedDate).toLocaleDateString()}
              </TableCell>
              <TableCell>
                <IconButton onClick={() => onDelete(job.id)}>
                  <DeleteIcon color="error" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}