import API from "../config/axiosConfig";

/*
====================================
Create Expense
POST /api/user/v1/expenses
====================================
*/
export const createExpense = (expenseData) => {

    return API.post(
        "/expenses",
        expenseData
    );

};


/*
====================================
Get Expense By Id
GET /api/user/v1/expenses/{expenseId}
====================================
*/
export const getExpenseById = (expenseId) => {

    return API.get(
        `/expenses/${expenseId}`
    );

};


/*
====================================
Get All Expenses By Trip
GET /api/user/v1/expenses/trip/{tripId}
====================================
*/
export const getTripExpenses = (tripId) => {

    return API.get(
        `/expenses/trip/${tripId}`
    );

};


/*
====================================
Update Expense
PUT /api/user/v1/expenses/{expenseId}
====================================
*/
export const updateExpense = (

    expenseId,
    expenseData

) => {

    return API.put(

        `/expenses/${expenseId}`,

        expenseData

    );

};


/*
====================================
Delete Expense
DELETE /api/user/v1/expenses/{expenseId}
====================================
*/
export const deleteExpense = (expenseId) => {

    return API.delete(
        `/expenses/${expenseId}`
    );

};