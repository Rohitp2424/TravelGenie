import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload } from "react-icons/fa";
import axios from "axios";
function AddPackage() {
  const navigate = useNavigate();

  const [packageData, setPackageData] = useState({
  title: "",
  destination: "",
  duration: "",
  price: "",
  currency: "₹",
  rating: "",
  status: "Active",
  imageUrl: "",
});


  const handleChange = (e) => {
    setPackageData({
      ...packageData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      "http://localhost:8080/api/packages",
      {
        title: packageData.title,
        destination: packageData.destination,
        duration: packageData.duration,
        price: Number(packageData.price),
        currency: packageData.currency,
        rating: Number(packageData.rating),
        status: packageData.status,
        imageUrl: packageData.imageUrl,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(response.data);

    alert("Package Added Successfully!");

    navigate("/packages");

  } catch (error) {
    console.error(error);

    if (error.response) {
      console.log(error.response.data);
    }

    alert("Failed to add package");
  }
};

return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">

    <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-10 py-8">

        <h1 className="text-4xl font-bold text-white">
          Add New Package
        </h1>

        <p className="text-purple-100 mt-2">
          Create a new travel package for your customers.
        </p>

      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10"
      >

        {/* Package Name */}
        <div>
          <label className="block font-semibold mb-2">
            Package Name
          </label>

          <input
            type="text"
            name="title"
            value={packageData.title}
            onChange={handleChange}
            placeholder="Enter package name"
            required
            className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Destination */}
        <div>
          <label className="block font-semibold mb-2">
            Destination
          </label>

          <input
            type="text"
            name="destination"
            value={packageData.destination}
            onChange={handleChange}
            placeholder="Enter destination"
            required
            className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block font-semibold mb-2">
            Duration
          </label>

          <input
            type="text"
            name="duration"
            value={packageData.duration}
            onChange={handleChange}
            placeholder="5 Days / 4 Nights"
            required
            className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block font-semibold mb-2">
            Rating
          </label>

          <input
            type="number"
            min="1"
            max="5"
            step="0.1"
            name="rating"
            value={packageData.rating}
            onChange={handleChange}
            placeholder="4.8"
            className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Currency */}
        <div>
          <label className="block font-semibold mb-2">
            Currency
          </label>

          <select
            name="currency"
            value={packageData.currency}
            onChange={handleChange}
            className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="₹">INR (₹)</option>
            <option value="$">USD ($)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
            <option value="AED">AED</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block font-semibold mb-2">
            Price
          </label>

          <input
            type="number"
            name="price"
            value={packageData.price}
            onChange={handleChange}
            placeholder="25000"
            required
            className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block font-semibold mb-2">
            Status
          </label>

          <select
            name="status"
            value={packageData.status}
            onChange={handleChange}
            className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="md:col-span-2">
  <label className="block font-semibold mb-2">
    Image URL
  </label>

  <input
    type="text"
    name="imageUrl"
    value={packageData.imageUrl}
    onChange={handleChange}
    placeholder="Paste image URL"
    required
    className="w-full h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
  />
</div>

        {/* Buttons */}
        <div className="md:col-span-2 flex justify-end gap-4 pt-4">

          <button
            type="button"
            onClick={() => navigate("/packages")}
            className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-lg hover:from-purple-700 hover:to-indigo-700 transition"
          >
            Save Package
          </button>

        </div>

      </form>

    </div>

  </div>
);
}

export default AddPackage;