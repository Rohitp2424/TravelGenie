-- ============================================
-- Travel Planner Platform
-- Flyway Migration V1
-- Creates Initial Database Schema
-- ============================================

-- ============================================
-- USERS
-- ============================================

CREATE TABLE users (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    first_name VARCHAR(50) NOT NULL,

    last_name VARCHAR(50) NOT NULL,

    email VARCHAR(100) NOT NULL UNIQUE,

    phone VARCHAR(10) NOT NULL,

    password VARCHAR(255) NOT NULL,

    profile_image VARCHAR(500),

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP

);

-- ============================================
-- TRIPS
-- ============================================

CREATE TABLE trips (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    trip_name VARCHAR(100) NOT NULL,

    description VARCHAR(500),

    source_city VARCHAR(100) NOT NULL,

    destination_city VARCHAR(100) NOT NULL,

    start_date DATE NOT NULL,

    end_date DATE NOT NULL,

    budget DECIMAL(10,2) NOT NULL,

    status VARCHAR(20) NOT NULL,

    visibility VARCHAR(20) NOT NULL,

    owner_id BIGINT NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_trip_owner
        FOREIGN KEY (owner_id)
        REFERENCES users(id)

);

-- ============================================
-- ITINERARIES
-- ============================================

CREATE TABLE itineraries (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    trip_id BIGINT NOT NULL,

    day_number INT NOT NULL,

    title VARCHAR(100) NOT NULL,

    description VARCHAR(500),

    location VARCHAR(150),

    start_time DATETIME,

    end_time DATETIME,

    estimated_cost DECIMAL(10,2),

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_itinerary_trip
        FOREIGN KEY (trip_id)
        REFERENCES trips(id)
        ON DELETE CASCADE

);

-- ============================================
-- TRIP MEMBERS
-- ============================================

CREATE TABLE trip_members (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    trip_id BIGINT NOT NULL,

    user_id BIGINT NOT NULL,

    role VARCHAR(20) NOT NULL,

    invitation_status VARCHAR(20) NOT NULL,

    invited_by BIGINT,

    joined_at DATETIME,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_trip_member_trip
        FOREIGN KEY (trip_id)
        REFERENCES trips(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_trip_member_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_trip_member_invited_by
        FOREIGN KEY (invited_by)
        REFERENCES users(id)

);

-- ============================================
-- BUDGETS
-- ============================================

CREATE TABLE budgets (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    trip_id BIGINT NOT NULL UNIQUE,

    total_budget DECIMAL(12,2) NOT NULL,

    remaining_budget DECIMAL(12,2) NOT NULL,

    currency VARCHAR(10) NOT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_budget_trip
        FOREIGN KEY (trip_id)
        REFERENCES trips(id)
        ON DELETE CASCADE

);

-- ============================================
-- EXPENSES
-- ============================================

CREATE TABLE expenses (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    trip_id BIGINT NOT NULL,

    budget_id BIGINT NOT NULL,

    title VARCHAR(150) NOT NULL,

    description VARCHAR(500),

    amount DECIMAL(12,2) NOT NULL,

    category VARCHAR(50) NOT NULL,

    expense_date DATE NOT NULL,

    paid_by BIGINT NOT NULL,

    receipt_url VARCHAR(255),

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_expense_trip
        FOREIGN KEY (trip_id)
        REFERENCES trips(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_expense_budget
        FOREIGN KEY (budget_id)
        REFERENCES budgets(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_expense_paid_by
        FOREIGN KEY (paid_by)
        REFERENCES users(id)

);

-- ============================================
-- BOOKINGS
-- ============================================

CREATE TABLE bookings (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    trip_id BIGINT NOT NULL,

    booking_type VARCHAR(30) NOT NULL,

    title VARCHAR(150) NOT NULL,

    provider_name VARCHAR(150),

    booking_reference VARCHAR(100),

    booking_date DATE NOT NULL,

    start_date DATE NOT NULL,

    end_date DATE,

    amount DECIMAL(12,2) NOT NULL,

    currency VARCHAR(10) NOT NULL DEFAULT 'INR',

    status VARCHAR(30) NOT NULL,

    notes VARCHAR(500),

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_booking_trip
        FOREIGN KEY (trip_id)
        REFERENCES trips(id)
        ON DELETE CASCADE

);

-- ============================================
-- NOTIFICATIONS
-- ============================================

CREATE TABLE notifications (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT NOT NULL,

    title VARCHAR(150) NOT NULL,

    message VARCHAR(500) NOT NULL,

    type VARCHAR(50) NOT NULL,

    is_read BOOLEAN NOT NULL DEFAULT FALSE,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_notification_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE

);