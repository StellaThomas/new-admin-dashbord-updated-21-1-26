import { Box } from "@mui/material";
import { useState } from "react";
import Sidebar from "../Components/Sidebar";

const drawerWidth = 260;

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f4f7fb" }}>
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <Box
        sx={{
          flexGrow: 1,
          ml: { md: `${drawerWidth}px` },
          bgcolor: "#f4f7fb",
        }}
      >
        {children({ setMobileOpen })}
      </Box>
    </Box>
  );
}
