import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import LandingPage from "./components/LandingPage";

import Login from "./components/Login";

import Register from "./components/Register";

import ProtectedRoute from "./components/ProtectedRoute";

import DonorDashboard from "./components/DonorDashboard";

import NGODashboard from "./components/NGODashboard";

import AdminDashboard from "./components/AdminDashboard";

import AvailableFoods from "./components/AvailableFoods";

import Profile from "./components/Profile";

function App() {

  return (

    <BrowserRouter>
     
      <Routes>
       <Route
  path="/profile"
  element={
    <ProtectedRoute>

      <Profile />

    </ProtectedRoute>
  }
/>
        {/* Landing Page */}

        <Route
          path="/"
          element={<LandingPage />}
        />

        {/* Login */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register */}

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Donor Dashboard */}

        <Route
          path="/donor-dashboard"
          element={
            <ProtectedRoute>

              <DonorDashboard />

            </ProtectedRoute>
          }
        />

        {/* Available Foods */}

        <Route
          path="/available-foods"
          element={
            <ProtectedRoute>

              <AvailableFoods />

            </ProtectedRoute>
          }
        />

        {/* NGO Dashboard */}

        <Route
          path="/ngo-dashboard"
          element={
            <ProtectedRoute>

              <NGODashboard />

            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>

              <AdminDashboard />

            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;