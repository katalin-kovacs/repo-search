import { Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function AppLogo() {
  return (
    <>
      <Typography
        variant="h6"
        component={RouterLink}
        to="/search"
        sx={{
          flexGrow: 1,
          mr: 2,
          display: "flex",
          fontFamily: "monospace",
          fontWeight: 700,
          letterSpacing: ".3rem",
          color: "inherit",
          textDecoration: "none",
        }}
      >
        Repo Search App
      </Typography>
    </>
  );
}
