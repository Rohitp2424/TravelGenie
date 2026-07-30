import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaBoxOpen,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaStar,
} from "react-icons/fa";

import "../styles/AdminPages.css";

function ManagePackages() {

  const navigate = useNavigate();

  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {

      const response = await axios.get(
        "http://localhost:8080/api/packages"
      );

      console.log("Packages:", response.data);

      setPackages(
        Array.isArray(response.data)
          ? response.data
          : []
      );

    } catch (error) {

      console.error(
        "Error fetching packages:",
        error
      );

      setPackages([]);

    } finally {

      setLoading(false);

    }
  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this package?")) return;

    try {

      await axios.delete(
        `http://localhost:8080/api/packages/${id}`
      );

      fetchPackages();

    } catch (error) {

      console.error(error);

      alert("Failed to delete package");

    }
  };

  const filteredPackages = packages.filter((pkg) => {

    const matchesSearch =
      pkg.title.toLowerCase().includes(search.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      pkg.status === statusFilter;

    return matchesSearch && matchesStatus;

  });
  return (
    <div className="admin-page p-8">
      {/* Header */}
<div className="flex justify-between items-center mb-10">

  <div>
    <h1 className="text-5xl font-bold text-purple-700">
      Manage Packages
    </h1>

    <p className="text-gray-500 mt-2 text-lg">
      Manage all travel packages
    </p>
  </div>

  <button
    onClick={() => navigate("/add-package")}
    className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
  >
    <FaPlus />
    Add Package
  </button>

</div>

{/* Statistics Cards */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

  {/* Total Packages */}
  <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">

    <div>
      <p className="text-gray-500">Total Packages</p>
      <h2 className="text-4xl font-bold mt-2 text-purple-700">
        {packages.length}
      </h2>
    </div>

    <FaBoxOpen className="text-5xl text-purple-600" />

  </div>

  {/* Active Packages */}
  <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">

    <div>
      <p className="text-gray-500">Active Packages</p>
      <h2 className="text-4xl font-bold mt-2 text-green-600">
        {packages.filter((pkg) => pkg.status === "Active").length}
      </h2>
    </div>

    <FaCheckCircle className="text-5xl text-green-500" />

  </div>

  {/* Inactive Packages */}
  <div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">

    <div>
      <p className="text-gray-500">Inactive Packages</p>
      <h2 className="text-4xl font-bold mt-2 text-red-600">
        {packages.filter((pkg) => pkg.status === "Inactive").length}
      </h2>
    </div>

    <FaTimesCircle className="text-5xl text-red-500" />

  </div>

</div>
  {/* Search & Filter */}
<div className="bg-white rounded-3xl shadow-lg p-6 mb-8">

  <div className="flex flex-col md:flex-row gap-4">

    {/* Search */}
    <div className="relative flex-1">

      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

      <input
        type="text"
        placeholder="Search package by title or destination..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-xl outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
      />

    </div>

    {/* Status Filter */}
    <select
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
      className="h-12 px-5 border border-gray-300 rounded-xl outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
    >
      <option value="All">All Packages</option>
      <option value="Active">Active</option>
      <option value="Inactive">Inactive</option>
    </select>

  </div>

</div>
{/* Package Cards */}

{filteredPackages.length === 0 ? (

  <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

    <h2 className="text-3xl font-bold text-gray-700">
      No Packages Found
    </h2>

    <p className="text-gray-500 mt-3">
      Click <span className="font-semibold text-purple-600">Add Package</span> to create your first package.
    </p>

  </div>

) : (

  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

    {filteredPackages.map((pkg) => (

      <div
        key={pkg.id}
        className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
      >

        {/* Image */}

        <div className="relative">

          <img
  src={pkg.imageUrl}
  alt={pkg.title}
  className="w-full h-56 object-cover"
/>

          <span
            className={`absolute top-4 right-4 px-4 py-1 rounded-full text-sm font-semibold shadow ${
              pkg.status === "Active"
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {pkg.status}
          </span>

        </div>

        {/* Card Body */}

        <div className="p-6">

          <h2 className="text-2xl font-bold text-gray-800">
            {pkg.title}
          </h2>

          <p className="text-gray-500 mt-1">
            📍 {pkg.destination}
          </p>

          <div className="flex items-center justify-between mt-5">

            <div className="flex items-center gap-2 text-gray-600">
              <FaClock className="text-purple-600" />
              <span>{pkg.duration}</span>
            </div>

            <div className="flex items-center gap-2">
              <FaStar className="text-yellow-500" />
              <span className="font-semibold">
                {pkg.rating}
              </span>
            </div>

          </div>

          <h3 className="text-3xl font-bold text-purple-700 mt-6">
            {pkg.currency}{pkg.price}
          </h3>

          <p className="text-gray-600 mt-4 line-clamp-3">
            {pkg.description}
          </p>

          {/* Buttons */}

          <div className="flex gap-3 mt-6">

            <button
              onClick={() =>
                navigate(`/edit-package/${pkg.id}`)
              }
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl flex justify-center items-center gap-2 transition"
            >
              <FaEdit />
              Edit
            </button>

            <button
              onClick={() => handleDelete(pkg.id)}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex justify-center items-center gap-2 transition"
            >
              <FaTrash />
              Delete
            </button>

          </div>

        </div>

      </div>

    ))}

  </div>

)}
    </div>
  );
}

export default ManagePackages;