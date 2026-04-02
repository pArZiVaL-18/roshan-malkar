import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { navItems, socialLinks } from "../data/portfolioData";
import BackgroundEffects from "./BackgroundEffects";
import Navbar from "./Navbar";
import SocialRail from "./SocialRail";

export default function AppLayout({ mode, onToggleMode }) {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        height: "100vh",
      }}
    >
      <BackgroundEffects />
      <Navbar navItems={navItems} mode={mode} onToggleMode={onToggleMode} />
      <SocialRail links={socialLinks} />
      <Box
        component="main"
        sx={{
          height: "calc(100vh - 72px)",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
