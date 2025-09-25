import { Box, Typography } from "@mui/material";

export default function Page2() {
  const imgSrc = "https://i.pinimg.com/736x/bf/f5/d0/bff5d074d399bdfec6071e9168398406.jpg";
  const pageTitle = "Page 2";

  return (
    <>
      <Typography variant="h6">{pageTitle}</Typography>
      <Box component="img" sx={{ width: "50%" }} src={imgSrc} alt={pageTitle} />
    </>
  );
}
