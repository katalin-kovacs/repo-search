import * as React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { IconButton, Typography, useTheme, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import { MENU_ITEMS } from "./AppMenu";

export default function DropDownMenu() {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const mobileMenuItems = MENU_ITEMS.filter((item) => item.type === "DDMenu");
  const menuItmes = isMobile ? MENU_ITEMS : mobileMenuItems;

  const navigate = useNavigate();

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = (path?: string) => {
    setAnchorElNav(null);
    if (path) navigate(path);
  };

  return (
    <>
      <IconButton
        size="large"
        aria-label="pages dropdown"
        aria-controls="menu-appbar"
        aria-haspopup="true"
        onClick={handleOpenNavMenu}
        color="inherit"
      >
        <MenuIcon />
      </IconButton>

      <Menu
        id="menu-appbar"
        anchorEl={anchorElNav}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        open={Boolean(anchorElNav)}
        onClose={() => handleCloseNavMenu()}
      >
        {menuItmes.map((page) => (
          <MenuItem key={page.label} onClick={() => handleCloseNavMenu(page.path)}>
            <Typography sx={{ textAlign: "center" }}>{page.label}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
