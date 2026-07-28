import "../styles/ExpenseForm.css";

export default function ExpenseForm({

    expense,
    handleExpenseChange,
    handleExpenseSave,
    editingExpense

}) {

    return (

        <div className="expense-form-card">

            <h2>

                {

                    editingExpense

                        ?

                        "Update Expense"

                        :

                        "Add New Expense"

                }

            </h2>

            <div className="expense-form">

                <div className="form-group">

                    <label>Title</label>

                    <input
                        type="text"
                        name="title"
                        placeholder="Flight Tickets"
                        value={expense.title}
                        onChange={handleExpenseChange}
                    />

                </div>

                <div className="form-group">

                    <label>Description</label>

                    <textarea
                        name="description"
                        placeholder="Optional description"
                        rows="3"
                        value={expense.description}
                        onChange={handleExpenseChange}
                    />

                </div>

                <div className="expense-grid">

                    <div className="form-group">

                        <label>Amount</label>

                        <input
                            type="number"
                            name="amount"
                            placeholder="0"
                            value={expense.amount}
                            onChange={handleExpenseChange}
                        />

                    </div>

                    <div className="form-group">

                        <label>Category</label>

                        <select
                            name="category"
                            value={expense.category}
                            onChange={handleExpenseChange}
                        >

                            <option value="FOOD">Food</option>
                            <option value="TRANSPORT">Transport</option>
                            <option value="HOTEL">Hotel</option>
                            <option value="SHOPPING">Shopping</option>
                            <option value="ENTERTAINMENT">Entertainment</option>
                            <option value="ACTIVITY">Activity</option>
                            <option value="OTHER">Other</option>

                        </select>

                    </div>

                </div>

                <div className="expense-grid">

                    <div className="form-group">

                        <label>Expense Date</label>

                        <input
                            type="date"
                            name="expenseDate"
                            value={expense.expenseDate}
                            onChange={handleExpenseChange}
                        />

                    </div>

                    <div className="form-group">

                        <label>Paid By</label>

                        <input
                            type="number"
                            name="paidBy"
                            placeholder="User Id"
                            value={expense.paidBy}
                            onChange={handleExpenseChange}
                        />

                    </div>

                </div>

                <button
                    className="expense-save-btn"
                    onClick={handleExpenseSave}
                >

                    {

                        editingExpense

                            ?

                            "Update Expense"

                            :

                            "Add Expense"

                    }

                </button>

            </div>

        </div>

    );

}