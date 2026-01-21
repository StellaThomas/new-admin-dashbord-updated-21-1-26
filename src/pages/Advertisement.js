// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   AppBar,
//   Toolbar,
//   Typography,
//   Container,
//   Paper,
//   Button,
//   CircularProgress,
//   Snackbar,
//   Alert,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   IconButton,
//   Grid,
//   Card,
//   CardMedia,
//   CardActions,
//   TextField,
//   LinearProgress,
// } from "@mui/material";
// import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import DeleteIcon from "@mui/icons-material/Delete";
// import EditIcon from "@mui/icons-material/Edit";
// import RefreshIcon from "@mui/icons-material/Refresh";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import logo from "../assets/logo.png";

// // const BASE_URL = "http://193.203.161.210:8002/api";
//  const BASE_URL = process.env.REACT_APP_API_BASE;

// export default function AdvertisementDashboard() {
//   const navigate = useNavigate();

//   // State management
//   const [advertisements, setAdvertisements] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(null);

//   // Dialog states
//   const [openUploadDialog, setOpenUploadDialog] = useState(false);
//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [editFile, setEditFile] = useState(null);
//   const [editPreviewUrl, setEditPreviewUrl] = useState(null);

//   // Snackbar
//   const [snack, setSnack] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   // Get auth token
//   const getAuthToken = () => {
//     return localStorage.getItem("authToken") || "";
//   };

//   // Fetch all advertisements
//   const fetchAdvertisements = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(`${BASE_URL}/advertisement`, {
//         headers: {
//           Authorization: `Bearer ${getAuthToken()}`,
//         },
//       });
//       setAdvertisements(response.data || []);
//       showSnack("Advertisements loaded successfully", "success");
//     } catch (error) {
//       console.error("Error fetching advertisements:", error);
//       showSnack("Failed to load advertisements", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle file selection
//   const handleFileSelect = (e, isEdit = false) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (!file.type.startsWith("image/")) {
//         showSnack("Please select an image file", "error");
//         return;
//       }

//       const reader = new FileReader();
//       reader.onloadend = () => {
//         if (isEdit) {
//           setEditFile(file);
//           setEditPreviewUrl(reader.result);
//         } else {
//           setSelectedFile(file);
//           setPreviewUrl(reader.result);
//         }
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // Upload advertisement
//   const handleUpload = async () => {
//     if (!selectedFile) {
//       showSnack("Please select an image file", "error");
//       return;
//     }

//     setUploading(true);
//     const formData = new FormData();
//     formData.append("advertisementBanner", selectedFile);

//     try {
//       const response = await axios.post(
//         `${BASE_URL}/advertisement`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${getAuthToken()}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       showSnack("Advertisement created successfully", "success");
//       setAdvertisements([response.data, ...advertisements]);
//       closeUploadDialog();
//     } catch (error) {
//       console.error("Error uploading advertisement:", error);
//       showSnack(error.response?.data?.error || "Failed to upload advertisement", "error");
//     } finally {
//       setUploading(false);
//     }
//   };

//   // Update advertisement (only banner)
//   const handleUpdate = async () => {
//     if (!editFile) {
//       showSnack("Please select a new image file", "error");
//       return;
//     }

//     setUploading(true);
//     const formData = new FormData();
//     formData.append("advertisementBanner", editFile);

//     try {
//       const response = await axios.put(
//         `${BASE_URL}/advertisement/${editingId}`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${getAuthToken()}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       showSnack("Advertisement updated successfully", "success");
//       setAdvertisements(
//         advertisements.map((ad) =>
//           ad._id === editingId ? response.data.advertisement : ad
//         )
//       );
//       closeEditDialog();
//     } catch (error) {
//       console.error("Error updating advertisement:", error);
//       showSnack(error.response?.data?.error || "Failed to update advertisement", "error");
//     } finally {
//       setUploading(false);
//     }
//   };

//   // Delete advertisement
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this advertisement?")) {
//       try {
//         await axios.delete(`${BASE_URL}/advertisement/${id}`, {
//           headers: {
//             Authorization: `Bearer ${getAuthToken()}`,
//           },
//         });

//         showSnack("Advertisement deleted successfully", "success");
//         setAdvertisements(advertisements.filter((ad) => ad._id !== id));
//       } catch (error) {
//         console.error("Error deleting advertisement:", error);
//         showSnack(error.response?.data?.error || "Failed to delete advertisement", "error");
//       }
//     }
//   };

//   // Dialog handlers
//   const closeUploadDialog = () => {
//     setOpenUploadDialog(false);
//     setSelectedFile(null);
//     setPreviewUrl(null);
//   };

//   const closeEditDialog = () => {
//     setOpenEditDialog(false);
//     setEditingId(null);
//     setEditFile(null);
//     setEditPreviewUrl(null);
//   };

//   const openEditForAdvertisement = (ad) => {
//     setEditingId(ad._id);
//     setEditPreviewUrl(ad.advertisementBanner);
//     setOpenEditDialog(true);
//   };

//   // Snackbar helper
//   const showSnack = (message, severity = "success") => {
//     setSnack({ open: true, message, severity });
//   };

//   const handleCloseSnack = () => {
//     setSnack({ ...snack, open: false });
//   };

//   // Format date
//   const formatDate = (dateString) => {
//     const options = { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" };
//     return new Date(dateString).toLocaleDateString("en-US", options);
//   };

//   // Load advertisements on mount
//   useEffect(() => {
//     fetchAdvertisements();
//   }, []);

//   return (
//     <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f5f5f5" }}>
//       {/* App Bar */}
//       <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
//         <Toolbar>
//           <IconButton
//             edge="start"
//             color="inherit"
//             onClick={() => navigate("/dashboard")}
//             sx={{ mr: 2 }}
//           >
//             <ArrowBackIcon />
//           </IconButton>
//           <Box sx={{ display: "flex", alignItems: "center", mr: 3 }}>
//             <img src={logo} alt="Logo" style={{ height: "40px", width: "auto" }} />
//           </Box>
//           <Typography variant="h6" sx={{ flexGrow: 1 }}>
//             Advertise  Management
//           </Typography>
//           <Button
//             variant="contained"
//             color="inherit"
//             startIcon={<RefreshIcon />}
//             onClick={fetchAdvertisements}
//             disabled={loading}
//           >
//             Refresh
//           </Button>
//         </Toolbar>
//       </AppBar>

//       {/* Main Content */}
//       <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
//         {/* Header Section */}
//         <Box sx={{ mb: 4 }}>
//           <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
//             <Typography variant="h5" sx={{ fontWeight: "bold" }}>
//               Active Advertisements ({advertisements.length})
//             </Typography>
//             <Button
//               variant="contained"
//               color="primary"
//               startIcon={<CloudUploadIcon />}
//               onClick={() => setOpenUploadDialog(true)}
//               size="large"
//             >
//               Upload New Advertisement
//             </Button>
//           </Box>
//           <Typography variant="body2" sx={{ color: "#666" }}>
//             Manage your advertisement banners. Upload new banners, edit existing ones, or delete outdated advertisements.
//           </Typography>
//         </Box>

//         {/* Loading State */}
//         {loading && (
//           <Box sx={{ textAlign: "center", py: 4 }}>
//             <CircularProgress />
//             <Typography sx={{ mt: 2 }}>Loading advertisements...</Typography>
//           </Box>
//         )}

//         {/* Empty State */}
//         {!loading && advertisements.length === 0 && (
//           <Paper sx={{ p: 4, textAlign: "center", bgcolor: "#f9f9f9" }}>
//             <Typography variant="h6" sx={{ mb: 2 }}>
//               No Advertisements Yet
//             </Typography>
//             <Typography sx={{ mb: 3, color: "#666" }}>
//               Start by uploading your first advertisement banner.
//             </Typography>
//             <Button
//               variant="contained"
//               color="primary"
//               startIcon={<CloudUploadIcon />}
//               onClick={() => setOpenUploadDialog(true)}
//             >
//               Upload Advertisement
//             </Button>
//           </Paper>
//         )}

//         {/* Advertisement Grid */}
//         {!loading && advertisements.length > 0 && (
//           <Grid container spacing={3}>
//             {advertisements.map((ad) => (
//               <Grid item xs={12} sm={6} md={4} key={ad._id}>
//                 <Card
//                   sx={{
//                     height: "100%",
//                     display: "flex",
//                     flexDirection: "column",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//                     transition: "transform 0.2s, box-shadow 0.2s",
//                     "&:hover": {
//                       transform: "translateY(-4px)",
//                       boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
//                     },
//                   }}
//                 >
//                   {/* Image */}
//                   <CardMedia
//                     component="img"
//                     height="200"
//                     image={`http://193.203.161.210:8002${ad.advertisementBanner}`}
//                     alt="Advertisement"
//                     sx={{ objectFit: "cover" }}
//                     onError={(e) => {
//                       e.target.src = `http://193.203.161.210:8002${ad.advertisementBanner}`;
//                     }}
//                   />

//                   {/* Content */}
//                   <Box sx={{ flexGrow: 1, p: 2 }}>
//                     <Typography variant="caption" sx={{ color: "#999" }}>
//                       ID: {ad._id.substring(0, 8)}...
//                     </Typography>
//                     <Typography variant="body2" sx={{ mt: 1, color: "#666" }}>
//                       Created: {formatDate(ad.createdAt)}
//                     </Typography>
//                     <Typography variant="body2" sx={{ mt: 0.5, color: "#666" }}>
//                       Updated: {formatDate(ad.updatedAt)}
//                     </Typography>
//                   </Box>

//                   {/* Actions */}
//                   <CardActions sx={{ pt: 0 }}>
//                     <Button
//                       size="small"
//                       color="primary"
//                       startIcon={<EditIcon />}
//                       onClick={() => openEditForAdvertisement(ad)}
//                       fullWidth
//                       variant="outlined"
//                       sx={{ mr: 1 }}
//                     >
//                       Edit
//                     </Button>
//                     <Button
//                       size="small"
//                       color="error"
//                       startIcon={<DeleteIcon />}
//                       onClick={() => handleDelete(ad._id)}
//                       variant="outlined"
//                       fullWidth
//                     >
//                       Delete
//                     </Button>
//                   </CardActions>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>
//         )}
//       </Container>

//       {/* Upload Dialog */}
//       <Dialog open={openUploadDialog} onClose={closeUploadDialog} maxWidth="sm" fullWidth>
//         <DialogTitle sx={{ fontSize: "1.3rem", fontWeight: "bold" }}>
//           Upload New Advertisement
//         </DialogTitle>
//         <DialogContent sx={{ pt: 2 }}>
//           <Typography variant="body2" sx={{ mb: 2, color: "#666" }}>
//             Select an image file for your advertisement banner.
//           </Typography>

//           {/* File Input */}
//           <Box
//             sx={{
//               border: "2px dashed #1976d2",
//               borderRadius: "8px",
//               p: 3,
//               textAlign: "center",
//               cursor: "pointer",
//               bgcolor: previewUrl ? "#f0f7ff" : "#fafafa",
//               transition: "all 0.3s",
//               mb: 2,
//               "&:hover": {
//                 bgcolor: "#f0f7ff",
//                 borderColor: "#1565c0",
//               },
//             }}
//             component="label"
//           >
//             <input
//               hidden
//               accept="image/*"
//               type="file"
//               onChange={handleFileSelect}
//             />
//             {previewUrl ? (
//               <Box>
//                 <Box
//                   component="img"
//                   src={previewUrl}
//                   alt="Preview"
//                   sx={{
//                     maxWidth: "100%",
//                     maxHeight: "300px",
//                     borderRadius: "4px",
//                     mb: 1,
//                   }}
//                 />
//                 <Typography variant="body2" sx={{ color: "primary.main" }}>
//                   Change Image
//                 </Typography>
//               </Box>
//             ) : (
//               <Box>
//                 <CloudUploadIcon sx={{ fontSize: "48px", color: "#1976d2", mb: 1 }} />
//                 <Typography variant="body2">
//                   Click to upload or drag and drop
//                 </Typography>
//                 <Typography variant="caption" sx={{ color: "#999" }}>
//                   PNG, JPG, GIF up to 10MB
//                 </Typography>
//               </Box>
//             )}
//           </Box>

//           {uploading && <LinearProgress sx={{ mb: 2 }} />}
//         </DialogContent>
//         <DialogActions sx={{ p: 2 }}>
//           <Button onClick={closeUploadDialog} disabled={uploading}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleUpload}
//             variant="contained"
//             color="primary"
//             disabled={!selectedFile || uploading}
//             sx={{ minWidth: "100px" }}
//           >
//             {uploading ? <CircularProgress size={24} /> : "Upload"}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Edit Dialog */}
//       <Dialog open={openEditDialog} onClose={closeEditDialog} maxWidth="sm" fullWidth>
//         <DialogTitle sx={{ fontSize: "1.3rem", fontWeight: "bold" }}>
//           Edit Advertisement Banner
//         </DialogTitle>
//         <DialogContent sx={{ pt: 2 }}>
//           <Typography variant="body2" sx={{ mb: 2, color: "#666" }}>
//             Select a new image to update the advertisement banner. Other details cannot be modified.
//           </Typography>

//           {/* Current Image */}
//           {editPreviewUrl && !editFile && (
//             <Box sx={{ mb: 2 }}>
//               <Typography variant="caption" sx={{ color: "#999" }}>
//                 Current Banner:
//               </Typography>
//               <Box
//                 component="img"
//                 src={editPreviewUrl}
//                 alt="Current Advertisement"
//                 sx={{
//                   maxWidth: "100%",
//                   maxHeight: "200px",
//                   borderRadius: "4px",
//                   mt: 1,
//                 }}
//                 onError={(e) => {
//                   e.target.src = "https://via.placeholder.com/400x200?text=Image+Not+Found";
//                 }}
//               />
//             </Box>
//           )}

//           {/* File Input */}
//           <Box
//             sx={{
//               border: "2px dashed #1976d2",
//               borderRadius: "8px",
//               p: 3,
//               textAlign: "center",
//               cursor: "pointer",
//               bgcolor: editFile ? "#f0f7ff" : "#fafafa",
//               transition: "all 0.3s",
//               "&:hover": {
//                 bgcolor: "#f0f7ff",
//                 borderColor: "#1565c0",
//               },
//             }}
//             component="label"
//           >
//             <input
//               hidden
//               accept="image/*"
//               type="file"
//               onChange={(e) => handleFileSelect(e, true)}
//             />
//             {editFile ? (
//               <Box>
//                 <Box
//                   component="img"
//                   src={editFile ? URL.createObjectURL(editFile) : editPreviewUrl}
//                   alt="Preview"
//                   sx={{
//                     maxWidth: "100%",
//                     maxHeight: "300px",
//                     borderRadius: "4px",
//                     mb: 1,
//                   }}
//                 />
//                 <Typography variant="body2" sx={{ color: "primary.main" }}>
//                   Change Image
//                 </Typography>
//               </Box>
//             ) : (
//               <Box>
//                 <CloudUploadIcon sx={{ fontSize: "48px", color: "#1976d2", mb: 1 }} />
//                 <Typography variant="body2">
//                   Click to upload new banner
//                 </Typography>
//                 <Typography variant="caption" sx={{ color: "#999" }}>
//                   PNG, JPG, GIF up to 10MB
//                 </Typography>
//               </Box>
//             )}
//           </Box>

//           {uploading && <LinearProgress sx={{ mt: 2 }} />}
//         </DialogContent>
//         <DialogActions sx={{ p: 2 }}>
//           <Button onClick={closeEditDialog} disabled={uploading}>
//             Cancel
//           </Button>
//           <Button
//             onClick={handleUpdate}
//             variant="contained"
//             color="primary"
//             disabled={!editFile || uploading}
//             sx={{ minWidth: "100px" }}
//           >
//             {uploading ? <CircularProgress size={24} /> : "Update"}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar */}
//       <Snackbar
//         open={snack.open}
//         autoHideDuration={4000}
//         onClose={handleCloseSnack}
//         anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//       >
//         <Alert
//           onClose={handleCloseSnack}
//           severity={snack.severity}
//           sx={{ width: "100%" }}
//         >
//           {snack.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }





























































import React, { useState, useEffect } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Paper,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Grid,
  Card,
  CardMedia,
  CardActions,
  TextField,
  LinearProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import RefreshIcon from "@mui/icons-material/Refresh";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../assets/logo.png";

// const BASE_URL = "http://193.203.161.210:8002/api";
 const BASE_URL = process.env.REACT_APP_API_BASE;
 const MAX_IMAGE_SIZE = 500 * 1024; // 500 KB


export default function AdvertisementDashboard() {
  const navigate = useNavigate();

  // State management
  const [advertisements, setAdvertisements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Dialog states
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editFile, setEditFile] = useState(null);
  const [editPreviewUrl, setEditPreviewUrl] = useState(null);

  // Snackbar
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Get auth token
  const getAuthToken = () => {
    return localStorage.getItem("authToken") || "";
  };

  // Fetch all advertisements
  const fetchAdvertisements = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}/advertisement`, {
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
        },
      });
      setAdvertisements(response.data || []);
      showSnack("Advertisements loaded successfully", "success");
    } catch (error) {
      console.error("Error fetching advertisements:", error);
      showSnack("Failed to load advertisements", "error");
    } finally {
      setLoading(false);
    }
  };

  // Handle file selection
//   const handleFileSelect = (e, isEdit = false) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   // ✅ Allow only images
//   if (!file.type.startsWith("image/")) {
//     showSnack("Please select a valid image file", "error");
//     return;
//   }

//   // ✅ Size limit check (500 KB)
//   if (file.size > MAX_IMAGE_SIZE) {
//     showSnack("Image size must be less than 500 KB", "error");
//     return;
//   }

//   const reader = new FileReader();
//   reader.onloadend = () => {
//     if (isEdit) {
//       setEditFile(file);
//       setEditPreviewUrl(reader.result);
//     } else {
//       setSelectedFile(file);
//       setPreviewUrl(reader.result);
//     }
//   };
//   reader.readAsDataURL(file);
// };

const handleFileSelect = (e, isEdit = false) => {
  const file = e.target.files[0];
  if (!file) return;

  const allowedTypes = ["image/jpeg", "image/png"];
  const allowedExtensions = [".jpg", ".jpeg", ".png"];
  const fileName = file.name.toLowerCase();
  const fileExtension = fileName.substring(fileName.lastIndexOf("."));

  // ❌ Type check
  if (!allowedTypes.includes(file.type)) {
    showSnack(
      "This image contains a virus. Please upload another image.",
      "error"
    );
    return;
  }

  // ❌ Extension check
  if (!allowedExtensions.includes(fileExtension)) {
    showSnack(
      "This image contains a virus. Please upload another image.",
      "error"
    );
    return;
  }

  // ❌ Size check (500 KB)
  if (file.size > MAX_IMAGE_SIZE) {
    showSnack(
      "This image contains a virus. Please upload another image.",
      "error"
    );
    return;
  }

  // ❌ Suspicious filename check
  const suspiciousWords = ["exe", "js", "apk", "bat", "cmd", "sh"];
  if (suspiciousWords.some(word => fileName.includes(word))) {
    showSnack(
      "This image contains a virus. Please upload another image.",
      "error"
    );
    return;
  }

  // ❌ Fake image content check
  const img = new Image();
  img.onload = () => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (isEdit) {
        setEditFile(file);
        setEditPreviewUrl(reader.result);
      } else {
        setSelectedFile(file);
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  img.onerror = () => {
    showSnack(
      "This image contains a virus. Please upload another image.",
      "error"
    );
  };

  img.src = URL.createObjectURL(file);
};


  // Upload advertisement
  const handleUpload = async () => {
    if (!selectedFile) {
      showSnack("Please select an image file", "error");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("advertisementBanner", selectedFile);

    try {
      const response = await axios.post(
        `${BASE_URL}/advertisement`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      showSnack("Advertisement created successfully", "success");
      setAdvertisements([response.data, ...advertisements]);
      closeUploadDialog();
    } catch (error) {
      console.error("Error uploading advertisement:", error);
      showSnack(error.response?.data?.error || "Failed to upload advertisement", "error");
    } finally {
      setUploading(false);
    }
  };

  // Update advertisement (only banner)
  const handleUpdate = async () => {
    if (!editFile) {
      showSnack("Please select a new image file", "error");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("advertisementBanner", editFile);

    try {
      const response = await axios.put(
        `${BASE_URL}/advertisement/${editingId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      showSnack("Advertisement updated successfully", "success");
      setAdvertisements(
        advertisements.map((ad) =>
          ad._id === editingId ? response.data.advertisement : ad
        )
      );
      closeEditDialog();
    } catch (error) {
      console.error("Error updating advertisement:", error);
      showSnack(error.response?.data?.error || "Failed to update advertisement", "error");
    } finally {
      setUploading(false);
    }
  };

  // Delete advertisement
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this advertisement?")) {
      try {
        await axios.delete(`${BASE_URL}/advertisement/${id}`, {
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
          },
        });

        showSnack("Advertisement deleted successfully", "success");
        setAdvertisements(advertisements.filter((ad) => ad._id !== id));
      } catch (error) {
        console.error("Error deleting advertisement:", error);
        showSnack(error.response?.data?.error || "Failed to delete advertisement", "error");
      }
    }
  };

  // Dialog handlers
  const closeUploadDialog = () => {
    setOpenUploadDialog(false);
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const closeEditDialog = () => {
    setOpenEditDialog(false);
    setEditingId(null);
    setEditFile(null);
    setEditPreviewUrl(null);
  };

  const openEditForAdvertisement = (ad) => {
    setEditingId(ad._id);
    setEditPreviewUrl(ad.advertisementBanner);
    setOpenEditDialog(true);
  };

  // Snackbar helper
  const showSnack = (message, severity = "success") => {
    setSnack({ open: true, message, severity });
  };

  const handleCloseSnack = () => {
    setSnack({ ...snack, open: false });
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Load advertisements on mount
  useEffect(() => {
    fetchAdvertisements();
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      {/* App Bar */}
      <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate("/dashboard")}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ display: "flex", alignItems: "center", mr: 3 }}>
            <img src={logo} alt="Logo" style={{ height: "40px", width: "auto" }} />
          </Box>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Advertise  Management
          </Typography>
          <Button
            variant="contained"
            color="inherit"
            startIcon={<RefreshIcon />}
            onClick={fetchAdvertisements}
            disabled={loading}
          >
            Refresh
          </Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        {/* Header Section */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              Active Advertisements ({advertisements.length})
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<CloudUploadIcon />}
              onClick={() => setOpenUploadDialog(true)}
              size="large"
            >
              Upload New Advertisement
            </Button>
          </Box>
          <Typography variant="body2" sx={{ color: "#666" }}>
            Manage your advertisement banners. Upload new banners, edit existing ones, or delete outdated advertisements.
          </Typography>
        </Box>

        {/* Loading State */}
        {loading && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <CircularProgress />
            <Typography sx={{ mt: 2 }}>Loading advertisements...</Typography>
          </Box>
        )}

        {/* Empty State */}
        {!loading && advertisements.length === 0 && (
          <Paper sx={{ p: 4, textAlign: "center", bgcolor: "#f9f9f9" }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              No Advertisements Yet
            </Typography>
            <Typography sx={{ mb: 3, color: "#666" }}>
              Start by uploading your first advertisement banner.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<CloudUploadIcon />}
              onClick={() => setOpenUploadDialog(true)}
            >
              Upload Advertisement
            </Button>
          </Paper>
        )}

        {/* Advertisement Grid */}
        {!loading && advertisements.length > 0 && (
          <Grid container spacing={3}>
            {advertisements.map((ad) => (
              <Grid item xs={12} sm={6} md={4} key={ad._id}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  {/* Image */}
                  <CardMedia
                    component="img"
                    height="200"
                    image={`http://193.203.161.210:8002${ad.advertisementBanner}`}
                    alt="Advertisement"
                    sx={{ objectFit: "cover" }}
                    onError={(e) => {
                      e.target.src = `http://193.203.161.210:8002${ad.advertisementBanner}`;
                    }}
                  />

                  {/* Content */}
                  <Box sx={{ flexGrow: 1, p: 2 }}>
                    <Typography variant="caption" sx={{ color: "#999" }}>
                      ID: {ad._id.substring(0, 8)}...
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, color: "#666" }}>
                      Created: {formatDate(ad.createdAt)}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, color: "#666" }}>
                      Updated: {formatDate(ad.updatedAt)}
                    </Typography>
                  </Box>

                  {/* Actions */}
                  <CardActions sx={{ pt: 0 }}>
                    <Button
                      size="small"
                      color="primary"
                      startIcon={<EditIcon />}
                      onClick={() => openEditForAdvertisement(ad)}
                      fullWidth
                      variant="outlined"
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDelete(ad._id)}
                      variant="outlined"
                      fullWidth
                    >
                      Delete
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      {/* Upload Dialog */}
      <Dialog open={openUploadDialog} onClose={closeUploadDialog} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: "1.3rem", fontWeight: "bold" }}>
          Upload New Advertisement
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Typography variant="body2" sx={{ mb: 2, color: "#666" }}>
            Select an image file for your advertisement banner.
          </Typography>

          {/* File Input */}
          <Box
            sx={{
              border: "2px dashed #1976d2",
              borderRadius: "8px",
              p: 3,
              textAlign: "center",
              cursor: "pointer",
              bgcolor: previewUrl ? "#f0f7ff" : "#fafafa",
              transition: "all 0.3s",
              mb: 2,
              "&:hover": {
                bgcolor: "#f0f7ff",
                borderColor: "#1565c0",
              },
            }}
            component="label"
          >
            <input
              hidden
              accept="image/*"
              type="file"
              onChange={handleFileSelect}
            />
            {previewUrl ? (
              <Box>
                <Box
                  component="img"
                  src={previewUrl}
                  alt="Preview"
                  sx={{
                    maxWidth: "100%",
                    maxHeight: "300px",
                    borderRadius: "4px",
                    mb: 1,
                  }}
                />
                <Typography variant="body2" sx={{ color: "primary.main" }}>
                  Change Image
                </Typography>
              </Box>
            ) : (
              <Box>
                <CloudUploadIcon sx={{ fontSize: "48px", color: "#1976d2", mb: 1 }} />
                <Typography variant="body2">
                  Click to upload or drag and drop
                </Typography>
               <Typography variant="caption" sx={{ color: "#999" }}>
  PNG, JPG up to 500 KB
</Typography>

              </Box>
            )}
          </Box>

          {uploading && <LinearProgress sx={{ mb: 2 }} />}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={closeUploadDialog} disabled={uploading}>
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            variant="contained"
            color="primary"
            disabled={!selectedFile || uploading}
            sx={{ minWidth: "100px" }}
          >
            {uploading ? <CircularProgress size={24} /> : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={openEditDialog} onClose={closeEditDialog} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: "1.3rem", fontWeight: "bold" }}>
          Edit Advertisement Banner
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Typography variant="body2" sx={{ mb: 2, color: "#666" }}>
            Select a new image to update the advertisement banner. Other details cannot be modified.
          </Typography>

          {/* Current Image */}
          {editPreviewUrl && !editFile && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" sx={{ color: "#999" }}>
                Current Banner:
              </Typography>
              <Box
                component="img"
                src={editPreviewUrl}
                alt="Current Advertisement"
                sx={{
                  maxWidth: "100%",
                  maxHeight: "200px",
                  borderRadius: "4px",
                  mt: 1,
                }}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/400x200?text=Image+Not+Found";
                }}
              />
            </Box>
          )}

          {/* File Input */}
          <Box
            sx={{
              border: "2px dashed #1976d2",
              borderRadius: "8px",
              p: 3,
              textAlign: "center",
              cursor: "pointer",
              bgcolor: editFile ? "#f0f7ff" : "#fafafa",
              transition: "all 0.3s",
              "&:hover": {
                bgcolor: "#f0f7ff",
                borderColor: "#1565c0",
              },
            }}
            component="label"
          >
            <input
              hidden
              accept="image/*"
              type="file"
              onChange={(e) => handleFileSelect(e, true)}
            />
            {editFile ? (
              <Box>
                <Box
                  component="img"
                  src={editFile ? URL.createObjectURL(editFile) : editPreviewUrl}
                  alt="Preview"
                  sx={{
                    maxWidth: "100%",
                    maxHeight: "300px",
                    borderRadius: "4px",
                    mb: 1,
                  }}
                />
                <Typography variant="body2" sx={{ color: "primary.main" }}>
                  Change Image
                </Typography>
              </Box>
            ) : (
              <Box>
                <CloudUploadIcon sx={{ fontSize: "48px", color: "#1976d2", mb: 1 }} />
                <Typography variant="body2">
                  Click to upload new banner
                </Typography>
                <Typography variant="caption" sx={{ color: "#999" }}>
                  PNG, JPG, GIF up to 10MB
                </Typography>
              </Box>
            )}
          </Box>

          {uploading && <LinearProgress sx={{ mt: 2 }} />}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={closeEditDialog} disabled={uploading}>
            Cancel
          </Button>
          <Button
            onClick={handleUpdate}
            variant="contained"
            color="primary"
            disabled={!editFile || uploading}
            sx={{ minWidth: "100px" }}
          >
            {uploading ? <CircularProgress size={24} /> : "Update"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={handleCloseSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnack}
          severity={snack.severity}
          sx={{ width: "100%" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}