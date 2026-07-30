# 🌍 Travel Planner Platform

A full-stack Travel Planner Platform that helps users plan, organize, and manage trips efficiently. The platform provides secure authentication, trip management, itinerary planning, expense tracking, bookings, notifications, weather updates, and interactive maps. An Admin Portal is also available for managing users, trips, and platform analytics.

---

## 🚀 Features

### 👤 User Module
- User Registration & Login
- JWT Authentication
- Profile Management
- Upload Profile Picture
- Secure Password Encryption

### ✈️ Trip Management
- Create Trip
- Update Trip
- Delete Trip
- View Trips
- Trip Visibility (Public / Private)
- Trip Status

### 📅 Itinerary Planner
- Day-wise itinerary
- Time-based scheduling
- Activity planning
- Estimated cost

### 👥 Trip Members
- Invite Members
- Assign Roles
- Join Trip
- Remove Members

### 💰 Budget & Expense Tracker
- Trip Budget
- Expense Categories
- Remaining Budget Calculation
- Receipt Upload Support

### 🏨 Bookings
- Flight Booking
- Hotel Booking
- Train Booking
- Cab Booking
- Activity Booking

### 🔔 Notifications
- Trip Notifications
- Booking Notifications
- Reminder Notifications

### 🌦 Weather Integration
- Live Weather Information
- Temperature
- Humidity
- Wind Speed
- Visibility
- Weather Conditions

### 🗺 Interactive Maps
- React Leaflet Integration
- Destination Location
- OpenStreetMap
- Google Maps Redirection

### 📊 Dashboard
- Upcoming Trip
- Weather Widget
- Map Widget
- Budget Summary
- Recent Bookings
- Statistics

### 🛡 Security
- JWT Authentication
- Spring Security
- Password Encryption (BCrypt)
- Protected REST APIs

---

# 👨‍💼 Admin Module

- Admin Login
- Dashboard Analytics
- User Management
- Trip Management
- Booking Monitoring
- Reports
- Notifications Management

---

# 🛠 Tech Stack

## Frontend
- React.js
- React Router
- Axios
- React Leaflet
- Leaflet
- CSS3
- HTML5

## Backend
- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- JWT Authentication

## Database
- MySQL
- Flyway Migration

## Tools
- Git
- GitHub
- Postman
- VS Code
- IntelliJ IDEA
- Maven

---

# 📂 Project Structure

```
Travel_Planner_Platform
│
├── Backend
│   ├── Authentication
│   ├── Users
│   ├── Trips
│   ├── Itinerary
│   ├── Trip Members
│   ├── Budget
│   ├── Expenses
│   ├── Bookings
│   ├── Notifications
│   ├── Weather
│   ├── Geocoding
│   └── Security
│
├── Frontend
│   ├── User
│   └── Admin
│
└── Database
    └── Flyway Migration
```

---

# 📡 APIs Used

## Internal APIs

- Authentication API
- User API
- Trip API
- Itinerary API
- Budget API
- Expense API
- Booking API
- Notification API

## External APIs

### OpenWeather API
Used for:
- Temperature
- Weather Condition
- Humidity
- Wind Speed
- Visibility

### OpenStreetMap / Nominatim API
Used for:
- Geocoding
- Latitude & Longitude

### React Leaflet
Used for:
- Interactive Maps
- Destination Location

---

# 🔐 Authentication Flow

```
User Login
      │
      ▼
JWT Generated
      │
      ▼
Stored in LocalStorage
      │
      ▼
Axios Interceptor
      │
      ▼
Protected REST APIs
```

---

# 🗃 Database Tables

- users
- trips
- itineraries
- trip_members
- budgets
- expenses
- bookings
- notifications

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/Rohitp2424/Travel_Planner_Platform.git
```

---

## Backend

```bash
cd Backend

mvn clean install

mvn spring-boot:run
```

Runs on

```
http://localhost:8080
```

---

## Frontend (User)

```bash
cd Frontend/User

npm install

npm start
```

Runs on

```
http://localhost:3000
```

---

## Frontend (Admin)

```bash
cd Frontend/Admin

npm install

npm start
```

Runs on

```
http://localhost:3001
```

---

# 🗄 Database Setup

1. Install MySQL
2. Create Database

```sql
CREATE DATABASE travel_planner;
```

3. Configure

```
application.properties
```

4. Run Spring Boot

Flyway automatically creates all required tables.

---

# 📈 Future Enhancements

- AI Trip Recommendations
- Chat Module
- Review & Ratings
- Wishlist
- Payment Gateway
- Flight Price Tracking
- Hotel Recommendation
- Email Notifications
- OTP Authentication
- Google Login
- Role-Based Authorization
- Admin Analytics Dashboard
- Cloud Deployment
- Docker Support

---

# 📷 Screenshots

- Landing Page
- Login
- Registration
- Dashboard
- Trip Planner
- Itinerary
- Budget
- Bookings
- Weather Widget
- Interactive Map
- Admin Dashboard

(Add screenshots here)

---

# 👨‍💻 Developed By

**Chandrika Pise**

Java Full Stack Developer

- Java
- Spring Boot
- React
- MySQL
- REST APIs
- Spring Security
- JWT Authentication

---

# ⭐ If you like this project

Give this repository a ⭐ on GitHub.# Travel_Planner_Platform
