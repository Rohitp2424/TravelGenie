import API from "../config/axiosConfig";

/*
====================================
Create Budget
POST /api/user/v1/budgets
====================================
*/
export const createBudget = (budgetData) => {

    return API.post(
        "/budgets",
        budgetData
    );

};


/*
====================================
Get Budget By Trip Id
GET /api/user/v1/budgets/{tripId}
====================================
*/
export const getBudgetByTripId = (tripId) => {

    return API.get(
        `/budgets/${tripId}`
    );

};


/*
====================================
Update Budget
PUT /api/user/v1/budgets/{budgetId}
====================================
*/
export const updateBudget = (

    budgetId,
    budgetData

) => {

    return API.put(

        `/budgets/${budgetId}`,

        budgetData

    );

};


/*
====================================
Delete Budget
DELETE /api/user/v1/budgets/{budgetId}
====================================
*/
export const deleteBudget = (budgetId) => {

    return API.delete(
        `/budgets/${budgetId}`
    );

};