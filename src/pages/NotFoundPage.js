import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import InternalLink from "../components/InternalLink";

function NotFoundPage() {
  return (
    <Container>
      <Typography variant="h4" align="center" gutterBottom>
        Not Found
      </Typography>
      <Typography
        variant="body1"
        align="center"
        style={{ marginTop: 12, paddingBottom: 12 }}
      >
        <InternalLink to="/">Return to home</InternalLink>
      </Typography>
    </Container>
  );
}

export default NotFoundPage;
