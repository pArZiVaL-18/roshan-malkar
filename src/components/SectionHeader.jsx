import { Box, Typography } from "@mui/material";

export default function SectionHeader({ title }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        mb: { xs: 4, md: 6 },
      }}
    >
      <Typography variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "2rem" } }}>
        <Box component="span" sx={{ color: "primary.main", pr: 0.5 }}>
          #
        </Box>
        {title}
      </Typography>
      <Box
        sx={{
          height: 2,
          flexGrow: 1,
          maxWidth: { xs: "100%", md: 560 },
          borderRadius: 1,
          background: (theme) =>
            `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
        }}
      />
    </Box>
  );
}
