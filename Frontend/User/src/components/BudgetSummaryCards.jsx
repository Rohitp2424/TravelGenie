import "../styles/BudgetSummaryCards.css";

export default function BudgetSummaryCards({

    totalBudget,
    totalSpent,
    remainingBudget,
    totalExpenses

}) {

    return (

        <div className="budget-summary-grid">

            <div className="budget-summary-card">

                <div className="card-icon budget-icon">
                    💰
                </div>

                <div>
                    <h4>Total Budget</h4>
                    <h2>₹{Number(totalBudget).toLocaleString()}</h2>
                </div>

            </div>

            <div className="budget-summary-card">

                <div className="card-icon spent-icon">
                    💸
                </div>

                <div>
                    <h4>Total Spent</h4>
                    <h2>₹{Number(totalSpent).toLocaleString()}</h2>
                </div>

            </div>

            <div className="budget-summary-card">

                <div className="card-icon remaining-icon">
                    💵
                </div>

                <div>
                    <h4>Remaining</h4>
                    <h2>₹{Number(remainingBudget).toLocaleString()}</h2>
                </div>

            </div>

            <div className="budget-summary-card">

                <div className="card-icon expense-icon">
                    📋
                </div>

                <div>
                    <h4>Total Expenses</h4>
                    <h2>{totalExpenses}</h2>
                </div>

            </div>

        </div>

    );

}