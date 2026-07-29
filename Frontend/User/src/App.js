import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import PlanTrip from "./pages/PlanTrip";
import Trips from "./pages/Trips";
import Itinerary from "./pages/Itinerary";
import Flights from "./pages/Flights";
import Hotels from "./pages/Hotels";
import ReviewBooking from "./pages/ReviewBooking";
import BookingSuccess from "./pages/BookingSuccess";
import MyBookings from "./pages/MyBookings";
import Wishlist from "./pages/Wishlist";
import Bookings from "./pages/Bookings";
import Budget from "./pages/Budget";
import BudgetTracker from "./pages/BudgetTracker";
import Recommendations from "./pages/Recommendations";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import TripDashboard from "./pages/TripDashboard";
import TripDetails from "./pages/TripDetails";
import TripMembers from "./pages/TripMembers";
import BudgetDashboard from "./pages/BudgetDashboard";
import BookHotel from "./pages/BookHotel";
import Reviews from './pages/Reviews';
import WriteReview from './pages/WriteReview';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destination/:id" element={<DestinationDetails />}/>
        <Route path="/plan-trip" element={<PlanTrip />} />
        <Route path="/trips" element={<Trips />}/>
        <Route path="/trip-dashboard" element={<TripDashboard />} />
        <Route path="/budget/:tripId" element={<BudgetDashboard />}/>
        <Route path="/trip/:id" element={<TripDetails />} />
        <Route path="/plan-trip/:tripId" element={<PlanTrip />} />
        <Route path="/itinerary/:tripId" element={<Itinerary />}/>
        <Route path="/trip-members/:tripId" element={<TripMembers />}/>
        <Route path="/flights" element={<Flights />} />
        <Route path="/flights/:tripId" element={<Flights />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:tripId" element={<Hotels />} />
        <Route path="/book-hotel" element={<BookHotel />}/>
        <Route path="/budget/:tripId" element={<BudgetDashboard />}/>
        
        <Route path="/expenses/:tripId" element={<BudgetDashboard />}/>
        <Route path="/review-booking" element={<ReviewBooking />}/>
        <Route path="/booking-success"element={<BookingSuccess />}/>
        <Route path="/my-bookings" element={<MyBookings />} />
        
        <Route path="/bookings/:tripId" element={<Bookings />}/>
        <Route path="/wishlist" element={<Wishlist />} />
       
        <Route path="/budget-tracker" element={<BudgetTracker />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reviews" element={<Reviews />} /> 
        <Route path="/write-review" element={<WriteReview />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;