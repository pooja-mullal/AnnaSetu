import { useEffect, useState } from "react";

import axios from "axios";

import Sidebar from "./Sidebar";

function AvailableFoods() {

  const [foods, setFoods] = useState([]);

  // JWT Token

  const token = localStorage.getItem("token");

  // Axios Config

  const config = {

    headers: {

      Authorization: `Bearer ${token}`
    }
  };

  // Fetch Only Logged-in Donor Foods

  const getFoods = async () => {

    try {

      const response = await axios.get(

        "http://localhost:8080/myfoods",

        config
      );

      setFoods(response.data);

    } catch(error) {

      console.log(error);
    }
  };

  useEffect(() => {

    getFoods();

  }, []);

  return (

    <div className="d-flex bg-light">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex-grow-1 p-4">

        {/* Top Navbar */}

        <div
          className="bg-white shadow-sm rounded p-3 mb-4 d-flex justify-content-between align-items-center"
        >

          <h3 className="fw-bold mb-0">

            My Available Foods

          </h3>

          <h5>

            Welcome 👋

          </h5>

        </div>

        {/* Table */}

        <div className="card border-0 shadow-sm p-4">

          <table className="table table-hover align-middle">

            <thead className="table-dark">

              <tr>

                <th>ID</th>
                <th>Donor Name</th>
                <th>Food</th>
                <th>Quantity</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {
                foods.map((food) => (

                  <tr key={food.id}>

                    <td>{food.id}</td>

                    <td>{food.donorName}</td>

                    <td>{food.foodName}</td>

                    <td>{food.quantity}</td>

                    <td>{food.location}</td>

                    <td>{food.contactNumber}</td>

                    <td>

                      {
                        food.status === "Available"
                        &&

                        <span className="badge bg-success">

                          Available

                        </span>
                      }

                      {
                        food.status === "Frozen"
                        &&

                        <span className="badge bg-warning text-dark">

                          Frozen

                        </span>
                      }

                      {
                        food.status === "Collected"
                        &&

                        <span className="badge bg-secondary">

                          Collected

                        </span>
                      }

                    </td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default AvailableFoods;