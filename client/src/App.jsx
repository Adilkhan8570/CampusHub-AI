import { Routes, Route } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from "react-hot-toast";
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Notifications from "./pages/Notifications";
import Bookmarks from "./pages/notes/Bookmarks";
import Dashboard from "./pages/dashboard/Dashboard";
import NotesList from "./pages/notes/NotesList";
import UploadNote from "./pages/notes/UploadNote";
import NoteDetails from "./pages/notes/NoteDetails";

import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";

// Temporary Pages
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
function App() {
  
    
  return (
  <>
    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 3000,
        style: {
          background: "#1E293B",
          color: "#fff",
          borderRadius: "16px",
          padding: "16px",
        },
        success: {
          iconTheme: {
            primary: "#22C55E",
            secondary: "#fff",
          },
        },
        error: {
          iconTheme: {
            primary: "#EF4444",
            secondary: "#fff",
          },
        },
      }}
    />

    <Routes>
      {/* Public Routes */}

      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notes" element={<NotesList />} />
          <Route path="/notes/upload" element={<UploadNote />} />
          <Route path="/notes/:id" element={<NoteDetails />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
            404 | Page Not Found
          </div>
        }
      />
    </Routes>
  </>
);
}

export default App;