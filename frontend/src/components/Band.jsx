import { Container, Typography, Box, Button, Stack } from "@mui/material";
import { Link as RouterLink } from "react-router";

const Band = () => {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Typography variant="overline" color="primary" sx={{ fontSize: 30 }}>
        The band
      </Typography>
      <Typography variant="h3" component="h1" gutterBottom>
        Kätälyst
      </Typography>
      <Box
        component="img"
        src="/assets/hero.jpg"
        alt="Kätälyst member photos"
        sx={{
          width: "100%",
          aspectRatio: "16/9",
          objectFit: "cover",
          borderRadius: 2,
          my: 3,
        }}
      />
      <Typography
        variant="body1"
        sx={{
          fontSize: { xs: "1rem", md: "1.15rem" },
          lineHeight: 1.8,
          maxWidth: "65ch",
        }}
      >
        Kätälyst is a rock/metal band from Helsinki, formed in 2015 by guitarist
        and keyboardist Shahrukh Bin Ali. Heavy riffs, big choruses and keys
        that cut through the noise: the band writes music meant to be played
        loud and heard live. From small club stages to their YouTube channel,
        Kätälyst keeps building its sound one show at a time. Check the events
        page for the next gig, and come find out for yourself.
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }}>
        <Button variant="contained" component={RouterLink} to="/events">
          Upcoming events
        </Button>
        <Button variant="outlined" component={RouterLink} to="/media">
          Photos and videos
        </Button>
      </Stack>
    </Container>
  );
};

export default Band;
