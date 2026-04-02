import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import { alpha, keyframes } from "@mui/material/styles";
import RevealOnScroll from "./RevealOnScroll";
import SectionHeader from "./SectionHeader";

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(1, 225, 255, 0.45);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(1, 225, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(1, 225, 255, 0);
  }
`;

export default function EducationSection({ items }) {
  return (
    <Container
      component="section"
      id="education"
      maxWidth="lg"
      sx={{
        height: "100%",
        py: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <SectionHeader title="education" />

      <Box sx={{ position: "relative", maxWidth: 900, mx: "auto", width: "100%" }}>
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            width: 4,
            borderRadius: 3,
            transform: "translateX(-50%)",
            backgroundColor: "primary.main",
            boxShadow: (theme) => `0 8px 20px ${alpha(theme.palette.primary.main, 0.35)}`,
          }}
        />

        <Stack spacing={1.5}>
          {items.map((item, index) => (
            <RevealOnScroll key={`${item.year}-${item.institute}`} delay={index * 100}>
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  justifyContent: {
                    xs: "flex-start",
                    md: index % 2 === 0 ? "flex-start" : "flex-end",
                  },
                  pl: { xs: 6, md: 0 },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    left: { xs: 14, md: "50%" },
                    top: 36,
                    transform: "translate(-50%, -50%)",
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    border: "2px solid",
                    borderColor: "background.paper",
                    backgroundColor: item.active ? "primary.main" : "secondary.main",
                    animation: item.active ? `${pulse} 1.2s infinite` : "none",
                    zIndex: 1,
                  }}
                />

                <Paper
                  elevation={0}
                  sx={{
                    width: { xs: "100%", md: "45%" },
                    p: { xs: 1.5, md: 1.8 },
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundImage: "none",
                  }}
                >
                  <Typography variant="subtitle1" sx={{ color: "primary.main", mb: 0.5 }}>
                    {item.year} <Box component="span">({item.score})</Box>
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.6 }}>
                    {item.details}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      pl: 1.2,
                      borderLeft: "2px solid",
                      borderColor: "text.primary",
                      fontStyle: "italic",
                    }}
                  >
                    {item.institute}
                  </Typography>
                </Paper>
              </Box>
            </RevealOnScroll>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}
