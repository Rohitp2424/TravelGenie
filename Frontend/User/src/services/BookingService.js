import API from "../config/axiosConfig";

/*
====================================
Create Booking
POST /api/user/v1/bookings
====================================
*/

export const createBooking = (bookingData) => {

    return API.post(

        "bookings",

        bookingData

    );

};

/*
====================================
Get Booking By Id
GET /api/user/v1/bookings/{bookingId}
====================================
*/

export const getBookingById = (bookingId) => {

    return API.get(

        `bookings/${bookingId}`

    );

};

/*
====================================
Get All Bookings By Trip
GET /api/user/v1/trips/{tripId}/bookings
====================================
*/

export const getTripBookings = (tripId) => {

    return API.get(

        `trips/${tripId}/bookings`

    );

};

/*
====================================
Update Booking
PUT /api/user/v1/bookings/{bookingId}
====================================
*/

export const updateBooking = (

    bookingId,

    bookingData

) => {

    return API.put(

        `bookings/${bookingId}`,

        bookingData

    );

};

/*
====================================
Delete Booking
DELETE /api/user/v1/bookings/{bookingId}
====================================
*/

export const deleteBooking = (bookingId) => {

    return API.delete(

        `bookings/${bookingId}`

    );

};

/*
====================================
Book Hotel
POST /bookings/hotel
====================================
*/

export const bookHotel = (hotelRequest) => {

    return API.post(

        "/bookings/hotel",

        hotelRequest

    );

};