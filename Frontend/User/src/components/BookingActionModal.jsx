import React from "react";

export default function BookingActionModal({
  isOpen,
  bookingType,
  bookingData,
  onContinue,
  onCancel,
  showReturnPrompt,
  onComplete,
  isSubmitting,
  successMessage,
  errorMessage
}) {
  if (!isOpen && !showReturnPrompt) {
    return null;
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, background: "rgba(17, 24, 39, 0.6)" }}>
      {isOpen ? (
        <div style={{ width: "100%", maxWidth: 560, background: "#fff", borderRadius: 24, boxShadow: "0 20px 60px rgba(0,0,0,0.2)", padding: 24 }}>
          <p style={{ margin: 0, color: "#7c3aed", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 12 }}>
            Booking confirmation
          </p>
          <h3 style={{ margin: "8px 0 12px", color: "#111827", fontSize: 24 }}>{bookingType === "Flight" ? "Confirm your flight booking" : "Confirm your hotel booking"}</h3>
          <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.6 }}>
            You will be redirected to a trusted booking partner in a new tab. Your Travel Planner will stay open so you can continue planning.
          </p>

          <div style={{ marginTop: 18, padding: 16, borderRadius: 16, background: "#f8f5ff", border: "1px solid #e9d5ff" }}>
            <p style={{ margin: 0, fontWeight: 700, color: "#111827" }}>{bookingData?.title || bookingData?.hotelName || bookingData?.airline || "Selected option"}</p>
            <p style={{ margin: "6px 0 0", color: "#4b5563" }}>
              {bookingType === "Flight"
                ? `${bookingData?.origin || "Origin"} → ${bookingData?.destination || "Destination"}`
                : `${bookingData?.address || bookingData?.location || "Location"}`}
            </p>
            <p style={{ margin: "6px 0 0", color: "#4b5563" }}>
              {bookingType === "Flight"
                ? `Price: ₹${Number(bookingData?.price || 0).toLocaleString()}`
                : `Stars: ${bookingData?.stars || "N/A"}`}
            </p>
          </div>

          {errorMessage ? <p style={{ marginTop: 12, color: "#dc2626", fontWeight: 600 }}>{errorMessage}</p> : null}

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
            <button onClick={onContinue} style={{ flex: 1, minWidth: 200, border: "none", borderRadius: 999, padding: "12px 16px", background: "#7c3aed", color: "#fff", cursor: "pointer", fontWeight: 700 }}>
              Continue to booking site
            </button>
            <button onClick={onCancel} style={{ border: "none", borderRadius: 999, padding: "12px 16px", background: "#f3f4f6", color: "#374151", cursor: "pointer", fontWeight: 700 }}>
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      {showReturnPrompt ? (
        <div style={{ marginTop: 16, width: "100%", maxWidth: 560, background: "#fff", borderRadius: 20, boxShadow: "0 18px 45px rgba(0,0,0,0.16)", padding: 20 }}>
          <h4 style={{ margin: "0 0 8px", color: "#111827" }}>Return to your planner</h4>
          <p style={{ margin: 0, color: "#6b7280" }}>Once you have completed the booking on the partner website, return to this tab and save it to your planner.</p>
          {successMessage ? <p style={{ marginTop: 10, color: "#16a34a", fontWeight: 600 }}>{successMessage}</p> : null}
          {errorMessage ? <p style={{ marginTop: 10, color: "#dc2626", fontWeight: 600 }}>{errorMessage}</p> : null}
          <button onClick={onComplete} disabled={isSubmitting} style={{ marginTop: 14, border: "none", borderRadius: 999, padding: "12px 16px", background: "#16a34a", color: "#fff", cursor: isSubmitting ? "wait" : "pointer", fontWeight: 700 }}>
            {isSubmitting ? "Saving booking..." : "I've Completed Booking"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
