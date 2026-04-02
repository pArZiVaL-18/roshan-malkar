import { Box, Container, Typography } from "@mui/material";

export default function FooterSection() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid",
        borderColor: "divider",
        backgroundColor: "background.paper",
        py: 3,
        mt: 3,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 1,
        }}
      >
        <Typography
          sx={{
            fontWeight: 800,
            "&::before": {
              content: '"@ "',
              color: "primary.main",
            },
          }}
        >
          pArZiVaL-18
        </Typography>
        <Typography sx={{ color: "text.secondary" }}>
          Copyright 2026. Made by pArZiVaL-18.
        </Typography>
      </Container>
    </Box>
  );
}
