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
    <Container
      component="section"
      id="contact"
      maxWidth="lg"
      sx={{
        height: "100%",
        py: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <SectionHeader title="contact-me" />

      <Grid container spacing={2} alignItems="stretch">
        <Grid item xs={12} md={7}>
          <Box>
            <Typography variant="h5" sx={{ mb: 1.2 }}>
              Hello, I am Roshan Malkar!
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>
              Currently pursuing a Master&apos;s degree from Fergusson College Pune.
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>
              I am always eager to learn new technologies and love turning concepts
              into real, functional projects.
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.8 }}>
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
            <CardContent sx={{ p: 1.6 }}>
              <Typography variant="subtitle1" sx={{ mb: 0.7 }}>{contact.introTitle}</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.4 }}>
                {contact.introSubtitle}
              </Typography>

              <Stack spacing={1}>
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

              <Typography variant="body2" sx={{ mt: 1.6, mb: 0.7, color: "text.secondary" }}>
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
