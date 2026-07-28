import ActivityCard from "./ActivityCard";

export default function ActivityList({

    itineraries,
    onEdit,
    onDelete

}) {

    if (!itineraries || itineraries.length === 0) {

        return (

            <div className="empty-state">

                <h3>No Activities Added Yet</h3>

                <p>

                    Start by adding your first itinerary activity.

                </p>

            </div>

        );

    }

    // Group itineraries by Day Number
    const groupedActivities = itineraries.reduce((groups, activity) => {

        const day = activity.dayNumber;

        if (!groups[day]) {

            groups[day] = [];

        }

        groups[day].push(activity);

        return groups;

    }, {});

    return (

        <div className="activity-list">

            {

                Object.keys(groupedActivities)

                    .sort((a, b) => a - b)

                    .map((day) => (

                        <div
                            key={day}
                            className="day-section"
                        >

                            <div className="day-header">

                                <h2>

                                    Day {day}

                                </h2>

                                <span>

                                    {

                                        groupedActivities[day].length

                                    }

                                    {" "}
                                    Activities

                                </span>

                            </div>

                            {

                                groupedActivities[day].map((activity) => (

                                    <ActivityCard

                                        key={activity.itineraryId}

                                        itinerary={activity}

                                        onEdit={onEdit}

                                        onDelete={onDelete}

                                    />

                                ))

                            }

                        </div>

                    ))

            }

        </div>

    );

}