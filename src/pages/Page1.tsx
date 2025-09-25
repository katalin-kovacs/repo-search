import { Box, Typography } from "@mui/material";

export default function Page1() {
  const imgSrc = "https://i.pinimg.com/736x/f0/a6/9e/f0a69ef75c98d89811f0581c5746b678.jpg";
  const pageTitle = "Page 1";

  return (
    <>
      <Typography variant="h6">{pageTitle}</Typography>
      <Box component="img" sx={{ width: "50%" }} src={imgSrc} alt={pageTitle} />
    </>
  );
}
