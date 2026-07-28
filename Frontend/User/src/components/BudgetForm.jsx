import "../styles/BudgetForm.css";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function BudgetForm({

    budget,
    handleBudgetChange,
    handleBudgetSave,
    handleDeleteBudget,
    editingBudget

})  {

    return (

        <div className="budget-form-card">

            <h2>

                {

                    editingBudget

                    ?

                    "Update Budget"

                    :

                    "Create Trip Budget"

                }

            </h2>

            <div className="budget-form">

                <div className="form-group">

                    <label>Total Budget</label>

                    <input
                        type="number"
                        name="totalBudget"
                        value={budget.totalBudget}
                        onChange={handleBudgetChange}
                    />

                </div>

                <div className="form-group">

                    <label>Currency</label>

                    <select
                        name="currency"
                        value={budget.currency}
                        onChange={handleBudgetChange}
                    >

                        <option value="INR">INR ₹</option>
                        <option value="USD">USD $</option>
                        <option value="EUR">EUR €</option>

                    </select>

                </div>

                <div className="budget-action-buttons">

                  {
                      editingBudget ? (

                          <>
                              <button
                                  className="budget-save-btn"
                                  onClick={handleBudgetSave}
                                  title="Update Budget"
                              >
                                  <FaEdit />
                              </button>

                              <button
                                  className="budget-delete-btn"
                                  onClick={handleDeleteBudget}
                                  title="Delete Budget"
                              >
                                  <FaTrash />
                              </button>
                          </>

                      ) : (

                          <button
                              className="budget-create-btn"
                              onClick={handleBudgetSave}
                          >
                              Create Budget
                          </button>

                      )
                  }

              </div>

            </div>

        </div>

    );

}