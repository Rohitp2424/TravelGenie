import "../styles/SummaryCards.css";

import {
    FaCalendarAlt,
    FaListUl,
    FaRupeeSign,
    FaPlaneDeparture
} from "react-icons/fa";

export default function SummaryCards({

    totalDays,
    totalActivities,
    totalCost,
    status

}) {

    return (

        <div className="summary-container">

            <div className="summary-card">

                <div className="summary-icon purple">

                    <FaCalendarAlt />

                </div>

                <div>

                    <h4>Total Days</h4>

                    <h2>{totalDays}</h2>

                </div>

            </div>

            <div className="summary-card">

                <div className="summary-icon blue">

                    <FaListUl />

                </div>

                <div>

                    <h4>Activities</h4>

                    <h2>{totalActivities}</h2>

                </div>

            </div>

            <div className="summary-card">

                <div className="summary-icon green">

                    <FaRupeeSign />

                </div>

                <div>

                    <h4>Total Cost</h4>

                    <h2>₹{totalCost}</h2>

                </div>

            </div>

            <div className="summary-card">

                <div className="summary-icon orange">

                    <FaPlaneDeparture />

                </div>

                <div>

                    <h4>Status</h4>

                    <h2>{status}</h2>

                </div>

            </div>

        </div>

    );

}