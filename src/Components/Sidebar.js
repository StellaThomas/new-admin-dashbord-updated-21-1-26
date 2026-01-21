// import {
//   Drawer,
//   Box,
//   Typography,
//   Divider,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
// } from "@mui/material";

// import DashboardIcon from "@mui/icons-material/Dashboard";
// import FileDownloadIcon from "@mui/icons-material/FileDownload";
// import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// import { useNavigate } from "react-router-dom";

// const drawerWidth = 260;

// export default function Sidebar({ mobileOpen, setMobileOpen }) {
//   const navigate = useNavigate();

//   const sidebarContent = (
//     <>
//       {/* HEADER */}
//       <Box sx={{ textAlign: "center", py: 4 }}>
//         <Typography variant="h6">Admin Panel</Typography>
//       </Box>

//       <Divider sx={{ background: "rgba(255,255,255,0.2)" }} />

//       {/* MENU */}
//       <List>
//         <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/dashboard")}>
//             <ListItemIcon sx={{ color: "white" }}>
//               <DashboardIcon />
//             </ListItemIcon>
//             <ListItemText primary="Dashboard" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/accepted-orders")}>
//             <ListItemIcon sx={{ color: "white" }}>
//               <CheckCircleIcon />
//             </ListItemIcon>
//             <ListItemText primary="Accepted Orders" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/upload-invoice")}>
//             <ListItemIcon sx={{ color: "white" }}>
//               <CloudUploadIcon />
//             </ListItemIcon>
//             <ListItemText primary="Upload Invoices" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/notifications")}>
//             <ListItemIcon sx={{ color: "white" }}>
//               <NotificationsActiveIcon />
//             </ListItemIcon>
//             <ListItemText primary="Notifications" />
//           </ListItemButton>
//         </ListItem>
//         <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/tracking")}>
//             <ListItemIcon sx={{ color: "white" }}>
//               <NotificationsActiveIcon />
//             </ListItemIcon>
//             <ListItemText primary="Map" />
//           </ListItemButton>
//         </ListItem>
//          <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/advertisement")}>
//             <ListItemIcon sx={{ color: "white" }}>
//               <NotificationsActiveIcon />
//             </ListItemIcon>
//             <ListItemText primary="Advertisement" />
//           </ListItemButton>
//         </ListItem>
//       </List>
//     </>
//   );

//   return (
//     <>
//       {/* DESKTOP SIDEBAR */}
//       <Drawer
//         variant="permanent"
//         sx={{
//           width: drawerWidth,
//           display: { xs: "none", md: "block" },
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             background: "linear-gradient(180deg,#073763,#021e3a)", // SAME UI
//             color: "white",
//           },
//         }}
//       >
//         {sidebarContent}
//       </Drawer>

//       {/* MOBILE SIDEBAR */}
//       <Drawer
//         variant="temporary"
//         open={mobileOpen}
//         onClose={() => setMobileOpen(false)}
//         ModalProps={{ keepMounted: true }}
//         sx={{
//           display: { xs: "block", md: "none" },
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             background: "linear-gradient(180deg,#073763,#021e3a)", // SAME UI
//             color: "white",
//           },
//         }}
//       >
//         {sidebarContent}
//       </Drawer>
//     </>
//   );
// }



















































import {
  Drawer,
  Box,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import MapIcon from "@mui/icons-material/Map";
import CampaignIcon from "@mui/icons-material/Campaign";

import { useNavigate } from "react-router-dom";

const drawerWidth = 260;

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const navigate = useNavigate();

  const sidebarContent = (
    <>
      {/* HEADER */}
      <Box sx={{ textAlign: "center", py: 4 }}>
        <Typography variant="h6">Admin Panel</Typography>
      </Box>

      <Divider sx={{ background: "rgba(255,255,255,0.2)" }} />

      {/* MENU */}
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/dashboard")}>
            <ListItemIcon sx={{ color: "white" }}>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/accepted-orders")}>
            <ListItemIcon sx={{ color: "white" }}>
              <CheckCircleIcon />
            </ListItemIcon>
            <ListItemText primary="Accepted Orders" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/upload-invoice")}>
            <ListItemIcon sx={{ color: "white" }}>
              <CloudUploadIcon />
            </ListItemIcon>
            <ListItemText primary="Upload Invoices" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/notifications")}>
            <ListItemIcon sx={{ color: "white" }}>
              <NotificationsActiveIcon />
            </ListItemIcon>
            <ListItemText primary="Notifications" />
          </ListItemButton>
        </ListItem>

       
        {<ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/tracking")}>
            <ListItemIcon sx={{ color: "white" }}>
              <MapIcon />
            </ListItemIcon>
            <ListItemText primary="Map" />
          </ListItemButton>
        </ListItem> }

        {/* ADVERTISEMENT */}
        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/advertisement")}>
            <ListItemIcon sx={{ color: "white" }}>
              <CampaignIcon />
            </ListItemIcon>
            <ListItemText primary="Advertisement" />
          </ListItemButton>
        </ListItem>
      </List>
    </>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            background: "linear-gradient(180deg,#073763,#021e3a)",
            color: "white",
          },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* MOBILE SIDEBAR */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            background: "linear-gradient(180deg,#073763,#021e3a)",
            color: "white",
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    </>
  );
}
