import { Box, Typography } from "@mui/material";

export default function PageNotFound() {
  const imgSrc =
    "https://cdn-useast1.kapwing.com/static/templates/scared-cat-meme-template-full-400dbb6d.webp";
  const notFoundText = "Page Not Found";

  return (
    <>
      <Typography variant="h6">{notFoundText}</Typography>
      <Box component="img" sx={{ width: "50%" }} src={imgSrc} alt={notFoundText} />
    </>
  );
}
