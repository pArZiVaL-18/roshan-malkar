import { Box, Container, Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function QuoteSection({ fallbackQuote }) {
  const [quote, setQuote] = useState(fallbackQuote);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTechQuote() {
      try {
        const response = await fetch(
          "https://api.quotable.io/random?tags=technology|famous-quotes",
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch quote");
        }

        const data = await response.json();
        setQuote({
          content: data.content,
          author: data.author,
        });
      } catch {
        setQuote(fallbackQuote);
      }
    }

    fetchTechQuote();

    return () => controller.abort();
  }, [fallbackQuote]);

  return (
    <Container maxWidth="md" sx={{ pb: { xs: 5, md: 7 } }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          position: "relative",
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: "background.paper",
          backgroundImage: (theme) =>
            `linear-gradient(160deg, ${theme.palette.background.default}, ${theme.palette.background.paper})`,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 10,
            left: 12,
            fontSize: "2.2rem",
            color: "primary.main",
            lineHeight: 1,
          }}
        >
          &quot;
        </Box>
        <Typography sx={{ px: { xs: 1.5, md: 2.2 }, color: "text.primary" }}>
          {quote.content}
        </Typography>
        <Typography sx={{ mt: 2, textAlign: "right", color: "text.secondary" }}>
          - {quote.author}
        </Typography>
      </Paper>
    </Container>
  );
}
