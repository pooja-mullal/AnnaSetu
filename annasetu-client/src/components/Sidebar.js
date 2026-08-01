import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { jwtDecode } from "jwt-decode";

import logo from "../assets/logo.png";

function Sidebar() {

  const navigate = useNavigate();

  const location = useLocation();

  const token =
    localStorage.getItem("token");

  const decoded =
    jwtDecode(token);

  const role = decoded.role;

  // Logout

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  // View Available Foods

  const handleFoodsClick = () => {

    // Already in donor dashboard

    if (
      location.pathname ===
      "/donor-dashboard"
    ) {

      const section =
        document.getElementById(
          "availableFoods"
        );

      section?.scrollIntoView({

        behavior: "smooth"
      });
    }

    // From profile or another page

    else {

      localStorage.setItem(
        "scrollToFoods",
        "true"
      );

      navigate("/donor-dashboard");
    }
  };

  return (

    <div
      className="d-flex flex-column justify-content-between text-white p-4"

      style={{

        width: "260px",

        minHeight: "100vh",

        background:
          "linear-gradient(to bottom, #141e30, #243b55)"
      }}
    >

      {/* Top Section */}

      <div>

        {/* Logo */}

        <div className="text-center mb-5">

          <img
            src={logo}
            alt="Logo"

            style={{

              width: "90px",

              height: "90px",

              objectFit: "contain"
            }}
          />

          <h3 className="text-white fw-bold mt-2">

            AnnaSetu

          </h3>

        </div>

        {/* Navigation */}

        <ul className="nav flex-column">

          {/* DONOR */}

          {
            role === "DONOR" && (

              <>

                {/* Donor Dashboard */}

                <li className="nav-item mb-3">

                  <Link
                    to="/donor-dashboard"
                    className="nav-link text-white"
                  >

                    🏠 Donor Dashboard

                  </Link>

                </li>

              

                {/* Profile */}

                <li className="nav-item mb-3">

                  <Link
                    to="/profile"
                    className="nav-link text-white"
                  >

                    👤 Profile

                  </Link>

                </li>

              </>
            )
          }

          {/* NGO */}

          {
            role === "NGO" && (

              <>

                <li className="nav-item mb-3">

                  <Link
                    to="/ngo-dashboard"
                    className="nav-link text-white"
                  >

                    🍱 NGO Dashboard

                  </Link>

                </li>

                <li className="nav-item mb-3">

                  <Link
                    to="/profile"
                    className="nav-link text-white"
                  >

                    👤 Profile

                  </Link>

                </li>

              </>
            )
          }

          {/* ADMIN */}

          {
            role === "ADMIN" && (

              <>

                <li className="nav-item mb-3">

                  <Link
                    to="/admin-dashboard"
                    className="nav-link text-white"
                  >

                    Admin Dashboard

                  </Link>

                </li>

                <li className="nav-item mb-3">

                  <Link
                    to="/profile"
                    className="nav-link text-white"
                  >

                    👤 Profile

                  </Link>

                </li>

              </>
            )
          }

        </ul>

      </div>

      {/* Logout */}

      <button
        className="btn btn-danger w-100"
        onClick={logout}
      >

        Logout

      </button>

    </div>
  );
}

export default Sidebar;