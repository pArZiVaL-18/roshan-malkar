import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import RevealOnScroll from "./RevealOnScroll";
import SectionHeader from "./SectionHeader";

export default function ProjectsSection({ items }) {
  return (
    <Container component="section" id="projects" maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
      <SectionHeader title="projects" />
      <Grid container spacing={3}>
        {items.map((project, index) => (
          <Grid key={project.title} item xs={12} sm={6} lg={4}>
            <RevealOnScroll delay={index * 90}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <CardMedia
                  component="img"
                  image={project.image}
                  alt={project.title}
                  sx={{ height: 220, objectFit: "cover" }}
                  loading="lazy"
                />
                <CardContent sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {project.title}
                  </Typography>

                  <Stack direction="row" spacing={0.7} useFlexGap flexWrap="wrap" sx={{ mb: 1.2 }}>
                    {project.tags.map((tag) => (
                      <Chip key={`${project.title}-${tag}`} label={tag} size="small" variant="outlined" />
                    ))}
                  </Stack>

                  <Typography sx={{ color: "text.secondary", mb: 2.5, flexGrow: 1 }}>
                    {project.description}
                  </Typography>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    <Button
                      component="a"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      size="small"
                      startIcon={<GitHubIcon />}
                    >
                      GitHub
                    </Button>
                    {project.live ? (
                      <Button
                        component="a"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="contained"
                        size="small"
                        startIcon={<LaunchRoundedIcon />}
                        sx={{ color: "#041017" }}
                      >
                        Live
                      </Button>
                    ) : null}
                  </Box>
                </CardContent>
              </Card>
            </RevealOnScroll>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
