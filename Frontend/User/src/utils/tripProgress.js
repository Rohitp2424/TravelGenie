const MODULE_WEIGHTS = {
  trip: 15,
  members: 15,
  flights: 15,
  hotels: 15,
  budget: 15,
  expenses: 15,
  itinerary: 10
};

const MODULE_ORDER = ["trip", "members", "flights", "hotels", "budget", "expenses", "itinerary"];

export const getTripProgressKey = (tripId) => `tripProgress_${tripId}`;

export const getDefaultTripProgress = () => ({
  tripStatus: "Planning",
  completedModules: [],
  selectedFlight: null,
  selectedHotel: null,
  budgetCreated: false,
  expenseCount: 0,
  itineraryCreated: false,
  lastUpdated: null
});

export const readTripProgress = (tripId) => {
  if (!tripId) return getDefaultTripProgress();

  try {
    const stored = localStorage.getItem(getTripProgressKey(tripId));
    if (!stored) return getDefaultTripProgress();

    const parsed = JSON.parse(stored);
    return {
      ...getDefaultTripProgress(),
      ...parsed,
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : []
    };
  } catch (error) {
    console.error("Unable to read trip progress", error);
    return getDefaultTripProgress();
  }
};

export const writeTripProgress = (tripId, progress) => {
  if (!tripId) return;

  const payload = {
    ...progress,
    lastUpdated: new Date().toISOString()
  };

  localStorage.setItem(getTripProgressKey(tripId), JSON.stringify(payload));
};

export const updateTripProgress = (tripId, updates) => {
  const current = readTripProgress(tripId);
  const next = {
    ...current,
    ...updates
  };
  writeTripProgress(tripId, next);
  return next;
};

export const markTripModule = (tripId, moduleName) => {
  const current = readTripProgress(tripId);
  const completedModules = current.completedModules.includes(moduleName)
    ? current.completedModules
    : [...current.completedModules, moduleName];

  return updateTripProgress(tripId, { completedModules });
};

export const calculateTripProgress = (tripId) => {
  const progress = readTripProgress(tripId);
  const completedModules = progress.completedModules || [];

  const percentage = MODULE_ORDER.reduce((total, moduleName) => {
    return completedModules.includes(moduleName) ? total + MODULE_WEIGHTS[moduleName] : total;
  }, 0);

  return {
    ...progress,
    percentage,
    status: percentage >= 100 ? "Completed" : percentage > 0 ? "In Progress" : "Planning"
  };
};

export const getNextModuleRoute = (tripId) => {
  const progress = calculateTripProgress(tripId);

  if (!progress.completedModules.includes("trip")) {
    return `/plan-trip/${tripId}`;
  }
  if (!progress.completedModules.includes("members")) {
    return `/trip-members/${tripId}`;
  }
  if (!progress.completedModules.includes("flights")) {
    return `/flights/${tripId}`;
  }
  if (!progress.completedModules.includes("hotels")) {
    return `/hotels/${tripId}`;
  }
  if (!progress.completedModules.includes("budget")) {
    return `/budget/${tripId}`;
  }
  if (!progress.completedModules.includes("expenses")) {
    return `/expenses/${tripId}`;
  }
  if (!progress.completedModules.includes("itinerary")) {
    return `/itinerary/${tripId}`;
  }

  return `/trip/${tripId}`;
};

export const getCurrentStepLabel = (tripId) => {
  const progress = calculateTripProgress(tripId);
  const completed = progress.completedModules || [];

  if (!completed.includes("trip")) return "Trip Details";
  if (!completed.includes("members")) return "Trip Members";
  if (!completed.includes("flights")) return "Flights";
  if (!completed.includes("hotels")) return "Hotels";
  if (!completed.includes("budget")) return "Budget";
  if (!completed.includes("expenses")) return "Expenses";
  if (!completed.includes("itinerary")) return "Itinerary";
  return "Completed";
};
