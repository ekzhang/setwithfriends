import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

function BannedPage({ time }) {
  const date = new Date(time);
  return (
    <Container style={{ padding: 16 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Banned
      </Typography>
      <Typography variant="body1" align="center" gutterBottom>
        Due to a violation of the site's code of conduct,{" "}
        <strong>you have been banned until {date.toLocaleString()}</strong>.
      </Typography>
      <Typography variant="body1" align="center" gutterBottom>
        If you believe this was a mistake, contact the site administrator.
      </Typography>
    </Container>
  );
}

export default BannedPage;
