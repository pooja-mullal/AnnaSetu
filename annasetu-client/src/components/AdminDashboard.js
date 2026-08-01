import { useEffect, useState } from "react";

import axios from "axios";

import Sidebar from "./Sidebar";

function AdminDashboard() {
  const [users, setUsers] = useState([]);

  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // Fetch Users

  const getUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8080/users", config);

      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Delete User

  const deleteUser = async (id, role) => {
    // Prevent deleting ADMIN

    if (role === "ADMIN") {
      alert("Admin cannot be deleted");

      return;
    }

    try {
      await axios.delete(`http://localhost:8080/user/${id}`, config);

      alert("User Deleted");

      getUsers();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="d-flex bg-light">
      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex-grow-1 p-4">
        {/* Top Navbar */}

        <div className="bg-white shadow-sm rounded p-3 mb-4 d-flex justify-content-between align-items-center">
          <h3 className="fw-bold mb-0">Admin Dashboard</h3>

          <h5>Welcome 👋</h5>
        </div>

        {/* Users Table */}

        <div className="card border-0 shadow-sm p-4">
          <h4 className="mb-4 fw-bold">Registered Users</h4>

          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users

                .filter((user) => user.role !== "ADMIN")

                .map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>

                    <td>{user.username}</td>

                    <td>
                      <span
                        className={
                          user.role === "ADMIN"
                            ? "badge bg-danger"
                            : user.role === "NGO"
                              ? "badge bg-warning text-dark"
                              : "badge bg-success"
                        }
                      >
                        {user.role}
                      </span>
                    </td>

                    <td>
                      {user.role !== "ADMIN" && (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteUser(user.id, user.role)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
