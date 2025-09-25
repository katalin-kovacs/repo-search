import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import DropDownMenu from "./header/DropDownMenu";
import { Container } from "@mui/material";
import AppLogo from "./header/AppLogo";
import AppMenu from "./header/AppMenu";

const Header = () => {
  return (
    <AppBar position="sticky">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <AppLogo />
          <AppMenu />
          <DropDownMenu />
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
