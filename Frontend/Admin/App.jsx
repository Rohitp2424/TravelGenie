import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";

import UserDashboard from "./pages/UserDashboard";

import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageBookings from "./pages/ManageBookings";
import ManageDestinations from "./pages/ManageDestinations";
import ManagePackages from "./pages/ManagePackages";
import ManageReviews from "./pages/ManageReviews";
import Reports from "./pages/Reports";
import AdminProfile from "./pages/AdminProfile";
import Sidebar from "./components/Sidebar";
import AddDestination from "./pages/AddDestination";
import AddPackage from "./pages/AddPackage";
function App() {

  return (

    <BrowserRouter>

      <Routes>


        {/* ================= PUBLIC PAGES ================= */}

        <Route 
          path="/" 
          element={<Navigate to="/Home" />} 
        />


        <Route 
          path="/Home" 
          element={<Home />} 
        />


        <Route 
          path="/register" 
          element={<Register />} 
        />


        <Route 
          path="/login" 
          element={<Login />} 
        />



        {/* ================= USER SIDE ================= */}

        <Route
          path="/user-dashboard"
          element={<UserDashboard />}
        />


        {/* ================= ADMIN SIDE ================= */}


       <Route
  path="/dashboard"
  element={
    <div className="admin-layout">

      <Sidebar />

      <main className="admin-content">

        <AdminDashboard />

      </main>

    </div>
  }
/>


        <Route
          path="/users"
          element={
            <div className="flex">


              <Sidebar />


              <main className="ml-64 w-full min-h-screen bg-gray-100 p-6">

                <ManageUsers />

              </main>


            </div>
          }
        />




        <Route
          path="/bookings"
          element={
            <div className="flex">


              <Sidebar />


              <main className="ml-64 w-full min-h-screen bg-gray-100 p-6">

                <ManageBookings />

              </main>


            </div>
          }
        />





        <Route
          path="/destinations"
          element={
            <div className="flex">


              <Sidebar />


              <main className="ml-64 w-full min-h-screen bg-gray-100 p-6">

                <ManageDestinations />

              </main>


            </div>
          }
        />
        <Route path="/destinations/add" element={<AddDestination />} />



        <Route
          path="/packages"
          element={
            <div className="flex">


              <Sidebar />


              <main className="ml-64 w-full min-h-screen bg-gray-100 p-6">

                <ManagePackages />

              </main>


            </div>
          }
        />
        <Route path="/add-package" element={<AddPackage />} />



        <Route
          path="/reviews"
          element={
            <div className="flex">


              <Sidebar />


              <main className="ml-64 w-full min-h-screen bg-gray-100 p-6">

                <ManageReviews />

              </main>


            </div>
          }
        />





        <Route
          path="/reports"
          element={
            <div className="flex">


              <Sidebar />


              <main className="ml-64 w-full min-h-screen bg-gray-100 p-6">

                <Reports />

              </main>


            </div>
          }
        />





        <Route
          path="/profile"
          element={
            <div className="flex">


              <Sidebar />


              <main className="ml-64 w-full min-h-screen bg-gray-100 p-6">

                <AdminProfile />

              </main>


            </div>
          }
        />



      </Routes>


    </BrowserRouter>

  );

}


export default App;