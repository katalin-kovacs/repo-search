import { Box, Tab, Tabs } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu_Item } from "./headerTypes";

export const MENU_ITEMS: Menu_Item[] = [
  { label: "Search", path: "/search", type: "Menu" },
  { label: "History", path: "/history", type: "Menu" },
  { label: "Page 1", path: "/page1", type: "DDMenu" },
  { label: "Page 2", path: "/page2", type: "DDMenu" },
];

export default function AppMenu() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentLocation = MENU_ITEMS.find((item) => location.pathname.includes(item.path));
  const [value, setValue] = useState(currentLocation ?? MENU_ITEMS[0]);

  useEffect(() => {
    setValue(currentLocation ?? MENU_ITEMS[0]);
  }, [location.pathname, currentLocation]);

  const handleChange = (_: React.SyntheticEvent, newValue: Menu_Item) => {
    setValue(newValue);
    navigate(newValue.path);
  };

  return (
    <Box sx={{ flexGrow: 1, display: { sm: "flex", xs: "none" } }}>
      <Tabs value={value} onChange={handleChange} textColor="inherit">
        {MENU_ITEMS.filter((item) => item.type === "Menu").map((item) => (
          <Tab key={item.label} value={item} label={item.label} />
        ))}
      </Tabs>
    </Box>
  );
}
