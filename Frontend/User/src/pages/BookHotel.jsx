import "../styles/BookHotel.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { searchHotels } from "../services/HotelService";
import { bookHotel } from "../services/BookingService";

export default function BookHotel() {

    const navigate = useNavigate();

    const [city, setCity] = useState("");
    const [radius, setRadius] = useState(100);

    const [hotels, setHotels] = useState([]);

    const [loading, setLoading] = useState(false);

    /*
    ====================================
    Search Hotels
    ====================================
    */

    const loadHotels = async () => {

        if (!city.trim()) {

            alert("Please enter a city.");

            return;

        }

        try {

            setLoading(true);

            const response = await searchHotels({

                city,

                radius

            });

            setHotels(response.data);

        }

        catch (error) {

            console.error(error);

            alert("Unable to fetch hotels.");

        }

        finally {

            setLoading(false);

        }

    };

    /*
    ====================================
    Book Hotel
    ====================================
    */

    const handleBookHotel = async (hotel) => {

        try {

            const request = {

                // Replace with selected trip later
                tripId: 1,

                hotelName: hotel.hotelName,

                address: hotel.address,

                latitude: hotel.latitude,

                longitude: hotel.longitude,

                stars: hotel.stars,

                phone: hotel.phone,

                website: hotel.website

            };

            const response = await bookHotel(request);

            alert(response.data.message);

            navigate("/my-bookings", {
                replace: true,
                state: {
                    successMessage: "Hotel booked successfully."
                }
            });

        }

        catch (error) {

            console.error(error);

            alert("Hotel booking failed.");

        }

    };

    return (

        <div className="book-hotel-page">

            <h1>Book Hotel</h1>

            {/* Search Box */}

            <div className="hotel-search-box">

                <input

                    type="text"

                    placeholder="Enter City"

                    value={city}

                    onChange={(e) => setCity(e.target.value)}

                />

                <input

                    type="number"

                    value={radius}

                    min="1"

                    onChange={(e) => setRadius(Number(e.target.value))}

                />

                <button onClick={loadHotels}>

                    Search Hotels

                </button>

            </div>

            {/* Loading */}

            {

                loading &&

                <div className="loading">

                    Searching Hotels...

                </div>

            }

            {/* No Hotels */}

            {

                !loading && hotels.length === 0 &&

                <div className="no-hotels">

                    <h2>No Hotels Found</h2>

                    <p>

                        Search for hotels using a city name.

                    </p>

                </div>

            }

            {/* Hotel List */}

            <div className="hotel-list">

                {

                    hotels.map((hotel, index) => (

                        <div

                            className="hotel-card"

                            key={index}

                        >

                            <img

                                className="hotel-image"

                                src={`https://picsum.photos/500/300?random=${index + 1}`}

                                alt={hotel.hotelName}

                            />

                            <div className="hotel-content">

                                <h2>

                                    {hotel.hotelName}

                                </h2>

                                <div className="hotel-info">

                                    📍 {hotel.address}

                                </div>

                                <div className="hotel-info hotel-stars">

                                    ⭐ {hotel.stars} Stars

                                </div>

                                <div className="hotel-info hotel-phone">

                                    📞 {hotel.phone || "Not Available"}

                                </div>

                                <div className="hotel-info">

                                    🌐

                                    {

                                        hotel.website ?

                                            (

                                                <a

                                                    href={hotel.website}

                                                    target="_blank"

                                                    rel="noreferrer"

                                                    className="hotel-website"

                                                >

                                                    Visit Website

                                                </a>

                                            )

                                            :

                                            " Not Available"

                                    }

                                </div>

                                <div className="hotel-footer">

                                    <button

                                        className="book-btn"

                                        onClick={() => handleBookHotel(hotel)}

                                    >

                                        Book Hotel

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}