import { Box, Typography } from "@mui/material";

export default function History() {
  const imgSrc = "https://i.pinimg.com/736x/f8/07/75/f8077576a6a926fa5d959bc44b1e8c09.jpg";
  const pageTitle = "History";

  return (
    <>
      <Typography variant="h6">{pageTitle}</Typography>
      <Box component="img" sx={{ width: "50%" }} src={imgSrc} alt={pageTitle} />
    </>
  );
}
