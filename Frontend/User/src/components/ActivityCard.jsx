import {
    FaMapMarkerAlt,
    FaClock,
    FaMoneyBillWave,
    FaEdit,
    FaTrash
} from "react-icons/fa";

export default function ActivityCard({

    itinerary,
    onEdit,
    onDelete

}) {

    const formatDateTime = (dateTime) => {

        if (!dateTime) return "-";

        return new Date(dateTime).toLocaleString();

    };

    return (

        <div className="activity-card">

            <div className="activity-header">

                <div>

                    <h3>{itinerary.title}</h3>

                    <span className="day-badge">

                        Day {itinerary.dayNumber}

                    </span>

                </div>

                <div className="activity-actions">

                    <button
                        className="edit-btn"
                        onClick={() => onEdit(itinerary)}
                    >

                        <FaEdit />

                    </button>

                    <button
                        className="delete-btn"
                        onClick={() => onDelete(itinerary.itineraryId)}
                    >

                        <FaTrash />

                    </button>

                </div>

            </div>

            <p className="activity-description">

                {itinerary.description}

            </p>

            <div className="activity-details">

                <div className="detail-item">

                    <FaMapMarkerAlt />

                    <span>{itinerary.location}</span>

                </div>

                <div className="detail-item">

                    <FaClock />

                    <span>

                        {formatDateTime(itinerary.startTime)}

                    </span>

                </div>

                <div className="detail-item">

                    <FaClock />

                    <span>

                        {formatDateTime(itinerary.endTime)}

                    </span>

                </div>

                <div className="detail-item cost">

                    <FaMoneyBillWave />

                    <span>

                        ₹{itinerary.estimatedCost}

                    </span>

                </div>

            </div>

        </div>

    );

}