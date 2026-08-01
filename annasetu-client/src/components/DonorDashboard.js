import { useEffect } from "react";

import { useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";

import FoodDashboard from "./FoodDashboard";

function DonorDashboard() {
  const location = useLocation();

  // Auto Scroll

  useEffect(() => {
    if (location.state?.scrollToFoods) {
      setTimeout(() => {
        const section = document.getElementById("availableFoods");

        section?.scrollIntoView({
          behavior: "smooth",
        });
      }, 200);
    }
  }, [location]);

  return (
    <div className="d-flex bg-light">
      {/* Sidebar */}

      <Sidebar />

      {/* Main */}

      <div
        id="dashboardContent"
        className="flex-grow-1 p-4"
        style={{
          height: "100vh",
          overflowY: "auto",
        }}
      >
        {/* Navbar */}

        <div className="bg-white shadow-sm rounded p-3 mb-4 d-flex justify-content-between align-items-center">
          <h3 className="mb-0 fw-bold">Donor Dashboard</h3>

          <div>Welcome 👋</div>
        </div>

        {/* Food Dashboard */}

        <div
          id="availableFoods"
          className="bg-white rounded shadow-sm p-4 mt-5"
          style={{
            minHeight: "700px",
          }}
        >
          <FoodDashboard />
        </div>
      </div>
    </div>
  );
}

export default DonorDashboard;
