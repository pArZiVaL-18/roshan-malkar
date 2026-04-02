import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { Box, IconButton, Tooltip } from "@mui/material";
import { alpha } from "@mui/material/styles";

function getIcon(type) {
  if (type === "github") {
    return <GitHubIcon fontSize="small" />;
  }

  if (type === "linkedin") {
    return <LinkedInIcon fontSize="small" />;
  }

  if (type === "instagram") {
    return <InstagramIcon fontSize="small" />;
  }

  return (
    <Box
      component="img"
      src="/leetcode.png"
      alt="LeetCode"
      sx={{ width: 18, height: 18, objectFit: "contain" }}
    />
  );
}

export default function SocialRail({ links }) {
  return (
    <Box
      sx={{
        position: "fixed",
        left: 18,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
        display: { xs: "none", xl: "flex" },
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box
        sx={{
          width: 2,
          height: 250,
          borderRadius: 2,
          backgroundColor: "secondary.main",
          boxShadow: (theme) => `0 10px 20px ${alpha(theme.palette.primary.main, 0.45)}`,
          mb: 1,
        }}
      />
      {links.map((link) => (
        <Tooltip key={link.url} title={link.label} placement="right">
          <IconButton
            component="a"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            sx={{
              width: 38,
              height: 38,
              border: "1px solid",
              borderColor: "divider",
              backgroundColor: (theme) => alpha(theme.palette.background.paper, 0.6),
              color: "text.primary",
              "&:hover": {
                color: "common.white",
                background: (theme) =>
                  `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                borderColor: "primary.main",
              },
            }}
          >
            {getIcon(link.type)}
          </IconButton>
        </Tooltip>
      ))}
    </Box>
  );
}
