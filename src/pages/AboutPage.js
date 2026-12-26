import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import InternalLink from "../components/InternalLink";

function AboutPage() {
  return (
    <Container>
      <Typography variant="h4" align="center" style={{ marginTop: 24 }}>
        About
      </Typography>
      <Paper style={{ padding: "1rem", maxWidth: 720, margin: "12px auto" }}>
        <Typography variant="body1" gutterBottom>
          setparty is an open-source multiplayer puzzle game for playing with
          friends.
        </Typography>
        <Typography variant="body1" gutterBottom>
          The project is based on{" "}
          <Link
            href="https://github.com/ekzhang/setwithfriends"
            underline="hover"
          >
            Set with Friends
          </Link>{" "}
          by Eric Zhang and Cynthia Du, licensed under the MIT License.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Source code and issues are available on{" "}
          <Link href="https://github.com/heewonseo7/setparty" underline="hover">
            GitHub
          </Link>
          . This project is not affiliated with the official SET card game.
        </Typography>
        <Typography variant="body2">
          Sounds from{" "}
          <Link
            href="https://notificationsounds.com/terms-of-use"
            underline="hover"
          >
            notificationsounds.com
          </Link>
          .
        </Typography>
      </Paper>
      <Typography variant="body1" align="center" style={{ marginTop: 12 }}>
        <InternalLink to="/">Return to home</InternalLink>
      </Typography>
    </Container>
  );
}

export default AboutPage;
