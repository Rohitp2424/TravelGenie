import { useState, useEffect } from "react";
import axios from "axios";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaUsers,
  FaUserCheck,
  FaUserTimes,
} from "react-icons/fa";
import "../styles/AdminPages.css";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All Users");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
    const token = localStorage.getItem("token");

const response = await axios.get(
 "http://localhost:8080/api/users/admin/all",
 {
   headers:{
     Authorization:`Bearer ${token}`
   }
 }
);

      console.log(response.data);
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filter === "All Users"
        ? true
        : filter === "Admin"
        ? user.role === "ROLE_ADMIN"
        : user.status === filter;

    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="admin-page p-8">
        <h2 className="text-xl text-center">Loading Users...</h2>
      </div>
    );
  }

  return (
    <div className="admin-page p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-5xl font-bold text-purple-700">
            Manage Users
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            Manage all registered users
          </p>
        </div>

        <button className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl shadow-lg">
          <FaPlus />
          Add User
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Total Users</p>
            <h2 className="text-4xl font-bold mt-2">{users.length}</h2>
          </div>

          <FaUsers className="text-5xl text-purple-600" />
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Active Users</p>
            <h2 className="text-4xl font-bold mt-2">
              {users.filter((u) => u.status === "Active").length}
            </h2>
          </div>

          <FaUserCheck className="text-5xl text-green-500" />
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Inactive Users</p>
            <h2 className="text-4xl font-bold mt-2">
              {users.filter((u) => u.status === "Inactive").length}
            </h2>
          </div>

          <FaUserTimes className="text-5xl text-red-500" />
        </div>

      </div>

      {/* Search */}
      <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">

        <div className="flex flex-col md:flex-row gap-4 items-center">

          <div className="relative flex-1 w-full">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 pl-12 border rounded-xl"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-12 px-4 border rounded-xl"
          >
            <option>All Users</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Admin</option>
          </select>

        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-purple-100">
            <tr>
              <th className="py-4 px-6 text-left">User</th>
              <th className="text-left">Email</th>
              <th className="text-center">Role</th>
              <th className="text-center">Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.length > 0 ? (

              filteredUsers.map((user) => (

                <tr key={user.id} className="border-b hover:bg-purple-50">

                  <td className="py-4 px-6">
                    <div>
                      <h3 className="font-semibold">
                        {user.fullName}
                      </h3>

                      <p className="text-sm text-gray-500">
                        ID #{user.id}
                      </p>
                    </div>
                  </td>

                  <td>{user.email}</td>

                  <td className="text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        user.role === "ROLE_ADMIN"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {user.role.replace("ROLE_", "")}
                    </span>
                  </td>

                  <td className="text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <div className="flex justify-center gap-3">
                      <button className="bg-blue-500 text-white p-3 rounded-lg">
                        <FaEdit />
                      </button>

                      <button className="bg-red-500 text-white p-3 rounded-lg">
                        <FaTrash />
                      </button>
                    </div>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="5" className="text-center py-8">
                  No users found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageUsers;