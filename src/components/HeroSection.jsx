import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { alpha, keyframes } from "@mui/material/styles";
import { useTypewriter } from "../hooks/useTypewriter";

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const blink = keyframes`
  0%, 50%, 100% {
    opacity: 1;
  }
  25%, 75% {
    opacity: 0;
  }
`;

export default function HeroSection({ titles, resumeUrl }) {
  const typedText = useTypewriter(titles, {
    typingSpeed: 100,
    deletingSpeed: 55,
    pause: 1800,
  });

  return (
    <Container component="section" id="home" maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
      <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
        <Grid item xs={12} md={7}>
          <Typography variant="h1" sx={{ lineHeight: 1.08, mb: 1.5 }}>
            Hi, I&apos;m <Box component="span" sx={{ color: "primary.main" }}>Roshan</Box>
          </Typography>

          <Box
            sx={{
              minHeight: 48,
              display: "flex",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "1.35rem", md: "2rem" },
                fontWeight: 700,
                color: "text.secondary",
                lineHeight: 1.1,
              }}
            >
              {typedText}
              <Box
                component="span"
                sx={{
                  display: "inline-block",
                  ml: 0.5,
                  color: "text.primary",
                  animation: `${blink} 1s infinite`,
                }}
              >
                |
              </Box>
            </Typography>
          </Box>

          <Typography variant="body1" sx={{ maxWidth: 580, mb: 3.2, color: "text.secondary" }}>
            Right now, I am all about cracking DSA problems, crafting smooth frontends,
            and wiring up powerful backends.
          </Typography>

          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
            <Button
              component="a"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              endIcon={<ArrowDownwardRoundedIcon />}
              sx={{ borderColor: "divider", color: "text.primary" }}
            >
              Resume
            </Button>
            <Button
              component="a"
              href="#projects"
              variant="contained"
              sx={{ color: "#041017" }}
            >
              View Projects
            </Button>
          </Stack>
        </Grid>

        <Grid item xs={12} md={5}>
          <Box
            sx={{
              width: { xs: 250, sm: 300, md: 360 },
              aspectRatio: "1 / 1",
              mx: "auto",
              position: "relative",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: -8,
                borderRadius: "50%",
                border: "4px solid transparent",
                borderTopColor: "primary.main",
                animation: `${spin} 3s linear infinite`,
              }}
            />
            <Box
              component="img"
              src="/profile1.jpg"
              alt="Roshan Malkar profile"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: (theme) => `0 20px 35px ${alpha(theme.palette.primary.main, 0.15)}`,
              }}
            />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
