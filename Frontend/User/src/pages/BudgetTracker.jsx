import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "../styles/BudgetTracker.css";

import {
    FaPlane,
    FaHotel,
    FaUtensils,
    FaBus,
    FaTicketAlt,
    FaPlus
} from "react-icons/fa";

import { getTripById } from "../services/TripService";
import {getTripBookings
} from "../services/BookingService";
import { getTripExpenses } from "../services/ExpenseService";
import { getAllItineraries } from "../services/ItineraryService";

import { getActiveTrip } from "../utils/activeTrip";

export default function BudgetTracker(){

const [trip, setTrip] = useState({});

const [bookings, setBookings] = useState([]);

const [expenses, setExpenses] = useState([]);

const [itineraries, setItineraries] = useState([]);

const [loading, setLoading] = useState(true);
const { tripId } = useParams();

const activeTrip = getActiveTrip();

const currentTripId =
    tripId ||
    activeTrip?.tripId ||
    activeTrip?.id;

useEffect(() => {

    if(currentTripId){

        loadBudgetData();

    }

}, [currentTripId]);

const loadBudgetData = async () => {

    try{

        setLoading(true);

        const [

            tripResponse,

            bookingResponse,

            expenseResponse,

            itineraryResponse

        ] = await Promise.all([

            getTripById(currentTripId),

            getTripBookings(currentTripId),

            getTripExpenses(currentTripId),

            getAllItineraries(currentTripId)

        ]);

        setTrip(tripResponse.data);

        setBookings(

            bookingResponse.data.bookings || []

        );

        setExpenses(

            expenseResponse.data.expenses || []

        );

        setItineraries(

            itineraryResponse.data.itineraries || []

        );

    }

    catch(error){

        console.log(error);

    }

    finally{

        setLoading(false);

    }

};

const totalBudget =
    Number(trip.budget || 0);

const flightSpent = bookings

.filter(

    booking => booking.bookingType === "FLIGHT"

)

.reduce(

    (sum, booking) =>

        sum + Number(booking.amount || 0),

    0

);

const hotelSpent = bookings

.filter(

    booking => booking.bookingType === "HOTEL"

)

.reduce(

    (sum, booking) =>

        sum + Number(booking.amount || 0),

    0

);

const expenseSpent = expenses

.reduce(

    (sum, expense) =>

        sum + Number(expense.amount || 0),

    0

);

const activitySpent = itineraries

.reduce(

    (sum, item) =>

        sum + Number(item.estimatedCost || 0),

    0

);

const expenseBreakdown = [

            {

                name:"Flights",

                icon:<FaPlane/>,

                amount:flightSpent,

                percent:

                totalBudget

                ?

                Math.round(

                (flightSpent/totalBudget)*100

                )

                :0,

                color:"flight"

            },

            {

                name:"Hotels",

                icon:<FaHotel/>,

                amount:hotelSpent,

                percent:

                totalBudget

                ?

                Math.round(

                (hotelSpent/totalBudget)*100

                )

                :0,

                color:"stay"

            },

            {

                name:"Activities",

                icon:<FaTicketAlt/>,

                amount:activitySpent,

                percent:

                totalBudget

                ?

                Math.round(

                (activitySpent/totalBudget)*100

                )

                :0,

                color:"activity"

            },

            {

                name:"Other Expenses",

                icon:<FaUtensils/>,

                amount:expenseSpent,

                percent:

                totalBudget

                ?

                Math.round(

                (expenseSpent/totalBudget)*100

                )

                :0,

                color:"food"

                }

                ];

    const totalSpent =

        flightSpent +

        hotelSpent +

        expenseSpent +

        activitySpent;

    const remaining =

        totalBudget -

        totalSpent;

    const percentage =

    totalBudget > 0

    ?

    Math.min(

    100,

    Math.round(

        (totalSpent / totalBudget) * 100

        )

        )

        :

        0;

    const bookingCount = bookings.length;

const expenseCount = expenses.length;

const itineraryCount = itineraries.length;

const budgetStatus =
    remaining >= 0
        ? "Within Budget"
        : "Over Budget";

const warningMessage =
    percentage >= 100
        ? "⚠️ Budget exceeded!"
        : percentage >= 80
        ? "⚠️ You have used more than 80% of your budget."
        : "✅ Budget is under control.";

const navigate = useNavigate();

return(

        <div className="budget-page">

        <h1>Budget Tracker</h1>

        <div className="budget-card">

        <div className="summary">

        <div className="summary-box">

            <p>Total Budget</p>

            <h2>₹{totalBudget.toLocaleString()}</h2>

                </div>

            <div className="summary-box">

            <p>Total Spent</p>

            <h2>₹{totalSpent.toLocaleString()}</h2>

            </div>

            <div className="summary-box">

            <p>Remaining</p>

            <h2>₹{remaining.toLocaleString()}</h2>

            </div>

            <div className="circle-box">

            <div className="circle">

            {percentage}%

            </div>

            </div>

        </div>

        <div className="budget-progress-section">

    <div className="progress-header">

        <span>Budget Usage</span>

        <span>{percentage}%</span>

    </div>

    <div className="budget-progress">

        <div
            className="budget-progress-fill"
            style={{ width: `${percentage}%` }}
        />

    </div>

    <p className="budget-warning">
        {warningMessage}
    </p>

</div>
        <div className="budget-stats">

    <div className="budget-stat-card">

        <h3>{bookingCount}</h3>

        <p>Bookings</p>

    </div>

    <div className="budget-stat-card">

        <h3>{expenseCount}</h3>

        <p>Expenses</p>

    </div>

    <div className="budget-stat-card">

        <h3>{itineraryCount}</h3>

        <p>Activities</p>

    </div>

    <div className="budget-stat-card">

        <h3>{budgetStatus}</h3>

        <p>Status</p>

    </div>

</div>


            <h2 className="expense-title">

            Expense Breakdown

            </h2>
            {

                    expenseBreakdown.map((item,index)=>(

                        <div
                            className="expense-row"
                            key={index}
                        >

                            <div className={`expense-icon ${item.color}`}>

                                {item.icon}

                            </div>

                            <div className="expense-name">

                                {item.name}

                            </div>

                            <div className="expense-progress">

                                <div
                                    className={`progress-fill ${item.color}`}
                                    style={{
                                        width:`${item.percent}%`
                                    }}
                                >

                                </div>

                            </div>

                            <div className="expense-price">

                                ₹{item.amount.toLocaleString()}

                                <span>

                                    ({item.percent}%)

                                </span>

                            </div>

                        </div>

                    ))

                }

                <button
                    className="add-expense"
                    onClick={() => navigate(`/expenses/${currentTripId}`)}
                >
                    <FaPlus />
                    Add Expense
                </button>

            </div>

        </div>

    );

}