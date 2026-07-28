import "../styles/BudgetProgress.css";

export default function BudgetProgress({

    totalBudget,

    totalSpent

}) {

    const percentage =

        totalBudget > 0

            ? Math.min(

                (totalSpent / totalBudget) * 100,

                100

            )

            : 0;

    const remaining =

        totalBudget - totalSpent;

    return (

        <div className="budget-progress-card">

            <div className="budget-progress-header">

                <div>

                    <h2>Budget Utilization</h2>

                    <p>

                        Track how much of your trip budget has been used.

                    </p>

                </div>

                <div className="budget-progress-percentage">

                    {percentage.toFixed(0)}%

                </div>

            </div>

            <div className="budget-progress-bar">

                <div

                    className="budget-progress-fill"

                    style={{

                        width: `${percentage}%`

                    }}

                ></div>

            </div>

            <div className="budget-progress-footer">

                <div>

                    <span>Budget</span>

                    <h3>

                        ₹{Number(totalBudget).toLocaleString()}

                    </h3>

                </div>

                <div>

                    <span>Spent</span>

                    <h3>

                        ₹{Number(totalSpent).toLocaleString()}

                    </h3>

                </div>

                <div>

                    <span>Remaining</span>

                    <h3>

                        ₹{Number(remaining).toLocaleString()}

                    </h3>

                </div>

            </div>

        </div>

    );

}