import { Box, CircularProgress, Typography } from "@mui/material";

export default function Loader() {
  const loadingText = "Loading...";

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Typography variant="h6">{loadingText}</Typography>
      <CircularProgress sx={{ mt: 1 }} />
    </Box>
  );
}
