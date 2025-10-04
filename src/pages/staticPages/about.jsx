// material-ui
import Typography from '@mui/material/Typography';

// project imports
import MainCard from 'components/MainCard';

const SamplePage = () => {

  return (
    <MainCard title="About">
      <Typography variant="body2">
        About Swagger and React project.
      </Typography>
    </MainCard>
  );
};

export default SamplePage;
