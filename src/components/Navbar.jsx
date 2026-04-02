import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { useState } from "react";

export default function Navbar({
  navItems,
  activeSection,
  onNavigate,
  mode,
  onToggleMode,
}) {
  const theme = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigate = (id) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: alpha(theme.palette.background.default, 0.72),
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 72, gap: 1.2 }}>
            <Typography
              variant="h6"
              sx={{
                flexShrink: 0,
                fontWeight: 800,
                letterSpacing: 0.5,
                "&::before": {
                  content: '"@ "',
                  color: "primary.main",
                },
              }}
            >
              pArZiVaL-18
            </Typography>

            <Stack
              direction="row"
              spacing={0.5}
              sx={{
                display: { xs: "none", md: "flex" },
                ml: "auto",
                mr: 1,
              }}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Button
                    key={item.id}
                    color="inherit"
                    onClick={() => handleNavigate(item.id)}
                    sx={{
                      color: isActive ? "primary.main" : "text.secondary",
                      borderBottom: "2px solid",
                      borderColor: isActive ? "primary.main" : "transparent",
                      borderRadius: 0,
                      px: 1.3,
                      minWidth: 0,
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>

            <Tooltip title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
              <IconButton color="inherit" onClick={onToggleMode}>
                {mode === "dark" ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
              </IconButton>
            </Tooltip>

            <IconButton
              color="inherit"
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: "inline-flex", md: "none" } }}
              aria-label="Open navigation"
            >
              <MenuRoundedIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            backgroundImage: "none",
            backgroundColor: "background.paper",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>
            Navigation
          </Typography>
          <List>
            {navItems.map((item) => (
              <ListItemButton
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                selected={activeSection === item.id}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
