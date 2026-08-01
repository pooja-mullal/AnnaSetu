import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import heroImage from "../assets/image.png";
import "../App.css";
function LandingPage() {

  return (

    <div>

      {/* Navbar */}

      <nav
        className="navbar navbar-expand-lg navbar-dark px-5 py-3"
        style={{
          background: "rgba(0,0,0,0.6)",
          position: "absolute",
          width: "100%",
          zIndex: "10"
        }}
      >

        <div className="container-fluid">

          <div className="d-flex align-items-center">

  <img
    src={logo}
    alt="Annasetu Logo"
    style={{
      width: "65px",
      height: "65px",
      objectFit: "contain"
    }}
  />

  <h2
    className="fw-bold text-white ms-2 mb-0"
  >

    Annasetu

  </h2>

</div>

          <div>

            <Link
              to="/login"
              className="btn btn-outline-light me-3"
            >

              Login

            </Link>

            <Link
              to="/register"
              className="btn btn-success"
            >

              Register

            </Link>

          </div>

        </div>

      </nav>

      {/* Hero Section */}

      <div
        className="d-flex align-items-center"
        style={{

          backgroundImage:
            `linear-gradient(
              rgba(0,0,0,0.55),
              rgba(0,0,0,0.55)
            ),
            url(${heroImage})`,

          backgroundSize: "cover",

          backgroundPosition: "center",

          minHeight: "100vh",

          paddingLeft: "80px",

          color: "white"
        }}
      >

        <div
          style={{
            maxWidth: "650px"
          }}
        >

          <h1
            className="fw-bold"
            style={{
              fontSize: "5rem",
              lineHeight: "1.1"
            }}
          >

            Share Food,
            <br />

            Share
            <span className="text-success">

              {" "}Hope.

            </span>

          </h1>

          <p
            className="mt-4"
            style={{
              fontSize: "1.5rem",
              color: "#ddd"
            }}
          >

            Your kindness can end hunger
            and bring smiles to many lives.

          </p>

          <div className="mt-5">

        <Link
  to="/register"
  className="donate-btn"
>

  <span className="me-2">

    ❤

  </span>

  DONATE FOOD

</Link>

           

          </div>

        </div>

      </div>

    </div>
  );
}

export default LandingPage;