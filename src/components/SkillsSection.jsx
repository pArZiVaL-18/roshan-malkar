import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import LaptopMacRoundedIcon from "@mui/icons-material/LaptopMacRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha, keyframes } from "@mui/material/styles";
import RevealOnScroll from "./RevealOnScroll";
import SectionHeader from "./SectionHeader";

const pulseDot = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(1, 225, 255, 0.5);
  }
  70% {
    box-shadow: 0 0 0 9px rgba(1, 225, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(1, 225, 255, 0);
  }
`;

const categoryIconMap = {
  "Programming Languages": <CodeRoundedIcon fontSize="small" />,
  Frontend: <LaptopMacRoundedIcon fontSize="small" />,
  "Databases & Tools": <StorageRoundedIcon fontSize="small" />,
  Backend: <DnsRoundedIcon fontSize="small" />,
};

export default function SkillsSection({ categories }) {
  return (
    <Container
      component="section"
      id="skills"
      maxWidth="lg"
      sx={{
        height: "100%",
        py: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <SectionHeader title="skills" />

      <Grid container spacing={1.5}>
        {categories.map((category, categoryIndex) => (
          <Grid key={category.title} item xs={12} md={6}>
            <RevealOnScroll delay={categoryIndex * 90}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: 1.5 }}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{
                      mb: 1.2,
                      pb: 0.7,
                      borderBottom: "2px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Box sx={{ color: "primary.main", display: "flex", alignItems: "center" }}>
                      {categoryIconMap[category.title]}
                    </Box>
                    <Typography variant="subtitle1">{category.title}</Typography>
                  </Stack>

                  <Stack spacing={1.2}>
                    {category.items.map((item) => (
                      <Tooltip key={`${category.title}-${item.name}`} title={item.tooltip} arrow placement="top-start">
                        <Box>
                          <Stack
                            direction={{ xs: "column", sm: "row" }}
                            justifyContent="space-between"
                            spacing={1}
                            sx={{ mb: 0.3 }}
                          >
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              {item.name}
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary" }}>
                              {item.level}%
                            </Typography>
                          </Stack>

                          <Box sx={{ position: "relative", mb: 0.7 }}>
                            <LinearProgress
                              variant="determinate"
                              value={item.level}
                              sx={{
                                height: 7,
                                borderRadius: 10,
                                backgroundColor: (theme) =>
                                  alpha(theme.palette.text.primary, theme.palette.mode === "dark" ? 0.18 : 0.12),
                                "& .MuiLinearProgress-bar": {
                                  borderRadius: 10,
                                  background: (theme) =>
                                    `linear-gradient(90deg, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
                                },
                              }}
                            />
                            <Box
                              sx={{
                                position: "absolute",
                                top: "50%",
                                left: `calc(${item.level}% - 6px)`,
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                transform: "translateY(-50%)",
                                backgroundColor: "primary.main",
                                animation: `${pulseDot} 1s ease-in-out infinite`,
                              }}
                            />
                          </Box>

                          <Typography
                            variant="caption"
                            sx={{
                              color: "text.secondary",
                              display: "block",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {item.details}
                          </Typography>
                        </Box>
                      </Tooltip>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </RevealOnScroll>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
