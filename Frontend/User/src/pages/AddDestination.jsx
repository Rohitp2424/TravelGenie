import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlane,
  FaMapMarkerAlt,
  FaGlobe,
  FaRupeeSign,
  FaUpload,
} from "react-icons/fa";
import axios from "axios";

function AddDestination() {
  const navigate = useNavigate();

  const [destination, setDestination] = useState({
    destinationName: "",
    city: "",
    country: "",
    price: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setDestination({
      ...destination,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:8080/api/destinations",
        {
          destinationName: destination.destinationName,
          city: destination.city,
          country: destination.country,
          description: "",
          price: Number(destination.price),
          rating: 0,
          imageUrl: destination.imageUrl,
          bestSeason: "",
          latitude: 0,
          longitude: 0,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      alert("Destination Added Successfully!");

      navigate("/destinations");
    } catch (error) {
      console.error(error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
      }

      alert("Failed to add destination");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-indigo-100 p-8">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl p-10">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white text-3xl shadow-lg">
            <FaPlane />
          </div>

          <h1 className="text-4xl font-bold text-purple-700 mt-4">
            Add New Destination
          </h1>

          <p className="text-gray-500 mt-2">
            Create a beautiful travel destination
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Destination Name */}
          <div>
            <label className="font-semibold text-gray-700">
              Destination Name
            </label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <FaMapMarkerAlt className="text-purple-600" />

              <input
                type="text"
                name="destinationName"
                value={destination.destinationName}
                onChange={handleChange}
                placeholder="Enter destination name"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="font-semibold text-gray-700">
              City
            </label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <FaMapMarkerAlt className="text-purple-600" />

              <input
                type="text"
                name="city"
                value={destination.city}
                onChange={handleChange}
                placeholder="Enter city"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Country */}
          <div>
            <label className="font-semibold text-gray-700">
              Country
            </label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <FaGlobe className="text-purple-600" />

              <input
                type="text"
                name="country"
                value={destination.country}
                onChange={handleChange}
                placeholder="Enter country"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="font-semibold text-gray-700">
              Package Price (₹)
            </label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <FaRupeeSign className="text-purple-600" />

              <input
                type="number"
                name="price"
                value={destination.price}
                onChange={handleChange}
                placeholder="Enter package price"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <label className="font-semibold text-gray-700">
              Image URL
            </label>

            <div className="flex items-center border rounded-xl px-4 mt-2">
              <FaUpload className="text-purple-600" />

              <input
                type="text"
                name="imageUrl"
                value={destination.imageUrl}
                onChange={handleChange}
                placeholder="Paste image URL"
                className="w-full p-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Image Preview */}
          {destination.imageUrl && (
            <div className="md:col-span-2">
              <img
                src={destination.imageUrl}
                alt="Preview"
                className="w-full h-72 object-cover rounded-2xl shadow"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
          )}

          {/* Buttons */}
          <div className="md:col-span-2 flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/destinations")}
              className="px-8 py-3 border rounded-xl hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
            >
              Save Destination
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDestination;