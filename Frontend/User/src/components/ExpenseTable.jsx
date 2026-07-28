import "../styles/ExpenseTable.css";
import { FaEdit, FaTrash, FaReceipt } from "react-icons/fa";

export default function ExpenseTable({

    expenses,
    handleEditExpense,
    handleDeleteExpense

}) {

    return (

        <div className="expense-table-card">

            <div className="expense-table-header">

                <h2>Expense History</h2>

                <span>{expenses.length} Expenses</span>

            </div>

            {

                expenses.length === 0 ?

                (

                    <div className="expense-empty">

                        <h3>No Expenses Added</h3>

                        <p>

                            Start adding expenses to track your trip spending.

                        </p>

                    </div>

                )

                :

                (

                    <table className="expense-table">

                        <thead>

                            <tr>

                                <th>Title</th>

                                <th>Category</th>

                                <th>Amount</th>

                                <th>Paid By</th>

                                <th>Date</th>

                                <th>Receipt</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                expenses.map((expense) => (

                                    <tr key={expense.expenseId}>

                                        <td>

                                            <strong>{expense.title}</strong>

                                            <br />

                                            <span className="expense-description">

                                                {expense.description}

                                            </span>

                                        </td>

                                        <td>

                                            <span className="category-badge">

                                                {expense.category}

                                            </span>

                                        </td>

                                        <td>

                                            ₹

                                            {Number(

                                                expense.amount

                                            ).toLocaleString()}

                                        </td>

                                        <td>

                                            {expense.paidBy}

                                        </td>

                                        <td>

                                            {expense.expenseDate}

                                        </td>

                                        <td>

                                            {

                                                expense.receiptUrl ?

                                                (

                                                    <a

                                                        href={expense.receiptUrl}

                                                        target="_blank"

                                                        rel="noreferrer"

                                                    >

                                                        <FaReceipt />

                                                    </a>

                                                )

                                                :

                                                "-"

                                            }

                                        </td>

                                        <td>

                                            <div className="expense-actions">

                                                <button

                                                    className="edit-btn"

                                                    onClick={() =>

                                                        handleEditExpense(expense)

                                                    }

                                                >

                                                    <FaEdit />

                                                </button>

                                                <button

                                                    className="delete-btn"

                                                    onClick={() =>

                                                        handleDeleteExpense(

                                                            expense.expenseId

                                                        )

                                                    }

                                                >

                                                    <FaTrash />

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                )

            }

        </div>

    );

}