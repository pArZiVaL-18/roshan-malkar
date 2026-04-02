import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import SectionHeader from "./SectionHeader";

export default function ContactSection({ contact, resumeUrl }) {
  return (
    <Container component="section" id="contact" maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
      <SectionHeader title="contact-me" />

      <Grid container spacing={3.2} alignItems="stretch">
        <Grid item xs={12} md={7}>
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Hello, I am Roshan Malkar!
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 1.6 }}>
              Currently pursuing a Master&apos;s degree from Fergusson College Pune.
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 1.6 }}>
              I am always eager to learn new technologies and love turning concepts
              into real, functional projects.
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 3 }}>
              I am currently open to collaborations and exciting tech projects.
              Whether you have a question, an idea, or just want to say hello,
              feel free to reach out.
            </Typography>

            <Button
              component="a"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              sx={{ borderColor: "divider", color: "text.primary" }}
            >
              Resume
            </Button>
          </Box>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>{contact.introTitle}</Typography>
              <Typography sx={{ color: "text.secondary", mb: 2.5 }}>
                {contact.introSubtitle}
              </Typography>

              <Stack spacing={1.5}>
                <Box sx={{ pl: 1.2, borderLeft: "3px solid", borderColor: "text.primary" }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <PhoneRoundedIcon fontSize="small" />
                    <Link href={contact.phoneHref} underline="hover" color="inherit">
                      {contact.phoneLabel}
                    </Link>
                  </Stack>
                </Box>

                <Box sx={{ pl: 1.2, borderLeft: "3px solid", borderColor: "text.primary" }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <EmailRoundedIcon fontSize="small" />
                    <Link href={contact.emailHref} underline="hover" color="inherit">
                      {contact.emailLabel}
                    </Link>
                  </Stack>
                </Box>
              </Stack>

              <Typography sx={{ mt: 3, mb: 1, color: "text.secondary" }}>
                Let&apos;s connect professionally!
              </Typography>

              <Box sx={{ pl: 1.2, borderLeft: "3px solid", borderColor: "text.primary" }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LinkedInIcon fontSize="small" />
                  <Link
                    href={contact.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                    color="inherit"
                  >
                    {contact.linkedinLabel}
                  </Link>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
