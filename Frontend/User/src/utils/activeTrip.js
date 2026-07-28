const ACTIVE_TRIP_KEY = "activeTrip";

export const getActiveTrip = () => {
  try {
    const stored = localStorage.getItem(ACTIVE_TRIP_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error("Unable to read active trip:", error);
    return null;
  }
};

export const setActiveTrip = (trip) => {
  if (!trip) {
    clearActiveTrip();
    return null;
  }

  const normalizedTrip = {
    ...trip,
    tripId: trip.tripId ?? trip.id,
    id: trip.id ?? trip.tripId
  };

  if (!normalizedTrip.tripId && !normalizedTrip.id) {
    return null;
  }

  localStorage.setItem(ACTIVE_TRIP_KEY, JSON.stringify(normalizedTrip));
  return normalizedTrip;
};

export const clearActiveTrip = () => {
  localStorage.removeItem(ACTIVE_TRIP_KEY);
};

export const getActiveTripId = () => {
  const trip = getActiveTrip();
  return trip?.tripId ?? trip?.id ?? null;
};
