import "../styles/Itinerary.css";

export default function ItineraryForm({

    itineraryData,
    handleChange,
    handleSave,
    editingId,
    handleCancel

}) {

    return (

        <div className="itinerary-form">

            <h2>

                {editingId ? "Update Activity" : "Add Activity"}

            </h2>

            <div className="form-group">

                <label>Day Number</label>

                <select
                    name="dayNumber"
                    value={itineraryData.dayNumber}
                    onChange={handleChange}
                >

                    {[1,2,3,4,5,6,7,8,9,10].map(day=>(
                        <option
                            key={day}
                            value={day}
                        >
                            Day {day}
                        </option>
                    ))}

                </select>

            </div>

            <div className="form-group">

                <label>Activity Title</label>

                <input
                    type="text"
                    name="title"
                    value={itineraryData.title}
                    placeholder="Temple Visit"
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Description</label>

                <textarea
                    name="description"
                    value={itineraryData.description}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Location</label>

                <input
                    type="text"
                    name="location"
                    value={itineraryData.location}
                    onChange={handleChange}
                />

            </div>

            <div className="date-row">

                <div className="form-group">

                    <label>Start Time</label>

                    <input
                        type="datetime-local"
                        name="startTime"
                        value={itineraryData.startTime}
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>End Time</label>

                    <input
                        type="datetime-local"
                        name="endTime"
                        value={itineraryData.endTime}
                        onChange={handleChange}
                    />

                </div>

            </div>

            <div className="form-group">

                <label>Estimated Cost (₹)</label>

                <input
                    type="number"
                    name="estimatedCost"
                    value={itineraryData.estimatedCost}
                    onChange={handleChange}
                />

            </div>

            <div className="button-row">

                <button
                    className="save-btn"
                    onClick={handleSave}
                >

                    {editingId ? "Update Activity" : "Save Activity"}

                </button>

                {

                    editingId &&

                    <button
                        className="cancel-btn"
                        onClick={handleCancel}
                    >

                        Cancel

                    </button>

                }

            </div>

        </div>

    );

}