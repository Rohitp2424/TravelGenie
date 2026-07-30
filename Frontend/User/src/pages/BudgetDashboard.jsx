import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

import ProgressBar from "../components/ProgressBar";
import "../styles/BudgetDashboard.css";
import BudgetSummaryCards from "../components/BudgetSummaryCards";
import BudgetProgress from "../components/BudgetProgress";
import BudgetForm from "../components/BudgetForm";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";
import { getTripById } from "../services/TripService";
import { getTripBookings } from "../services/BookingService";
import { getAllItineraries } from "../services/ItineraryService";

import { getActiveTrip } from "../utils/activeTrip";

// Import Budget Service functions
import {
    createBudget,
    updateBudget,
    deleteBudget,
    getBudgetByTripId
} from "../services/BudgetService";

// Import Expense Service functions
import {
    createExpense,
    getTripExpenses,
    updateExpense,
    deleteExpense
} from "../services/ExpenseService";

// Icons
import {
    FaWallet,
    FaMoneyBillWave,
    FaChartPie,
    FaPlusCircle,
    FaEdit,
    FaTrash,
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
    FaSpinner,
    FaInfoCircle,
    FaRupeeSign,
    FaCreditCard,
    FaUtensils,
    FaPlane,
    FaHotel,
    FaShoppingBag,
    FaBus,
    FaFilm,
    FaGift,
    FaCalendarAlt,
    FaClock,
    FaTrendUp,
    FaTrendDown,
    FaPercent,
    FaTimes,
    FaChevronDown,
    FaChevronUp,
    FaReceipt
} from "react-icons/fa";

export default function BudgetDashboard() {
    const { tripId } = useParams();
    const activeTrip = getActiveTrip();
    const currentTripId = tripId || activeTrip?.tripId || activeTrip?.id;

    const navigate = useNavigate();
    const location = useLocation();
    const isExpensesStep = location.pathname.includes("/expenses/");
    const currentStep = isExpensesStep ? 6 : 5;
    const pageTitle = isExpensesStep ? "Expense Tracking" : "Budget Planning";
    const pageSubtitle = isExpensesStep
        ? "Review your trip spending and keep every expense organized."
        : "Plan your trip budget and track spending carefully.";

    /*
    ====================================
    Budget State
    ====================================
    */

    const [budget, setBudget] = useState({
        budgetId: null,
        tripId: currentTripId,
        totalBudget: "",
        remainingBudget: "",
        currency: "INR"
    });

    const [editingBudget, setEditingBudget] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showBudgetForm, setShowBudgetForm] = useState(true);

    const handleBudgetChange = (e) => {
        const { name, value } = e.target;
        setBudget({
            ...budget,
            [name]: value
        });
    };

    const handleBudgetSave = async () => {
        try {
            setIsLoading(true);
            const request = {
                tripId: Number(tripId),
                totalBudget: Number(budget.totalBudget),
                currency: budget.currency
            };

            let response;
            if (editingBudget) {
                response = await updateBudget(
                    budget.budgetId,
                    request
                );
            } else {
                response = await createBudget(request);
            }

            alert(response.data.message || "Budget saved successfully!");
            setEditingBudget(false);
            await loadBudget();
            await loadExpenses();
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to save budget.");
        } finally {
            setIsLoading(false);
        }
    };

    /*
    ====================================
    Expense State
    ====================================
    */

    const [expenses, setExpenses] = useState([]);
    const [expense, setExpense] = useState({
        expenseId: null,
        tripId: Number(currentTripId),
        title: "",
        description: "",
        amount: "",
        category: "FOOD",
        expenseDate: "",
        paidBy: "",
        receiptUrl: ""
    });

    const [editingExpense, setEditingExpense] = useState(false);
    const [showExpenseForm, setShowExpenseForm] = useState(false);

    /*
    ====================================
    Handle Expense Form Change
    ====================================
    */

    const handleExpenseChange = (e) => {
        const { name, value } = e.target;
        setExpense({
            ...expense,
            [name]: value
        });
    };

    /*
    ====================================
    Save Expense
    ====================================
    */

    const handleExpenseSave = async () => {
        if (!budget.budgetId) {
            try {
                const budgetResponse = await getBudgetByTripId(currentTripId);
                if (budgetResponse?.data?.budgetId) {
                    setBudget({
                        ...budget,
                        budgetId: budgetResponse.data.budgetId,
                        totalBudget: budgetResponse.data.totalBudget || budgetResponse.data.amount || 0
                    });
                } else {
                    alert("Please create a budget first.");
                    return;
                }
            } catch (error) {
                alert("Please create a budget first.");
                return;
            }
        }

        try {
            setIsLoading(true);
            const request = {
                tripId: Number(tripId),
                budgetId: budget.budgetId,
                title: expense.title,
                description: expense.description,
                amount: Number(expense.amount),
                category: expense.category,
                expenseDate: expense.expenseDate,
                paidBy: Number(expense.paidBy),
                receiptUrl: expense.receiptUrl
            };

            let response;
            if (editingExpense) {
                response = await updateExpense(expense.expenseId, request);
            } else {
                response = await createExpense(request);
            }

            alert(response.data.message || "Expense saved successfully!");

            setExpense({
                expenseId: null,
                tripId: Number(tripId),
                budgetId: budget.budgetId,
                title: "",
                description: "",
                amount: "",
                category: "FOOD",
                expenseDate: "",
                paidBy: "",
                receiptUrl: ""
            });

            setEditingExpense(false);
            setShowExpenseForm(false);
            await loadBudget();
            await loadExpenses();
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to save expense.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditExpense = (expenseData) => {
        setExpense({
            expenseId: expenseData.expenseId,
            tripId: Number(tripId),
            budgetId: budget.budgetId,
            title: expenseData.title || "",
            description: expenseData.description || "",
            amount: expenseData.amount || "",
            category: expenseData.category || "FOOD",
            expenseDate: expenseData.expenseDate || "",
            paidBy: expenseData.paidBy || "",
            receiptUrl: expenseData.receiptUrl || ""
        });
        setEditingExpense(true);
        setShowExpenseForm(true);
        // Scroll to expense form
        setTimeout(() => {
            const expenseForm = document.querySelector('.expense-form-wrapper');
            if (expenseForm) {
                expenseForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    };

    const handleDeleteExpense = async (expenseId) => {
        const confirmDelete = window.confirm("Delete this expense?");
        if (!confirmDelete) return;

        try {
            const response = await deleteExpense(expenseId);
            alert(response.data.message || "Expense deleted successfully!");
            await loadBudget();
            await loadExpenses();
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to delete expense.");
        }
    };

    const handleDeleteBudget = async () => {
        if (!budget.budgetId) {
            alert("No budget to delete.");
            return;
        }

        const confirmDelete = window.confirm("Delete this budget? This will also delete all associated expenses.");
        if (!confirmDelete) return;

        try {
            const response = await deleteBudget(budget.budgetId);
            alert(response.data.message || "Budget deleted successfully!");
            
            setEditingBudget(false);
            setBudget({
                budgetId: null,
                tripId: tripId,
                totalBudget: "",
                remainingBudget: "",
                currency: "INR"
            });
            
            setSummary({
                totalBudget: 0,
                totalSpent: 0,
                remainingBudget: 0,
                totalExpenses: 0
            });

            setExpenses([]);
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to delete budget.");
        }
    };

    /*
    ====================================
    Summary Cards
    ====================================
    */

    const [summary, setSummary] = useState({
        totalBudget: 0,
        totalSpent: 0,
        remainingBudget: 0,
        totalExpenses: 0
    });

    /*
    ====================================
    Load Dashboard
    ====================================
    */

    useEffect(() => {
        if (!currentTripId) {
            navigate("/dashboard");
            return;
        }

        loadBudget();
        loadExpenses();

        const refreshBudget = () => {
            loadBudget();
            loadExpenses();
        };

        window.addEventListener("booking:updated", refreshBudget);
        return () => window.removeEventListener("booking:updated", refreshBudget);
    }, [currentTripId]);

    /*
    ====================================
    Load Budget
    ====================================
    */

    const loadBudget = async () => {
        try {
            const [
                tripResponse,
                bookingResponse,
                expenseResponse,
                itineraryResponse
            ] = await Promise.all([
                getTripById(currentTripId),
                getTripBookings(currentTripId),
                getTripExpenses(currentTripId),
                getAllItineraries(currentTripId)
            ]);

            const trip = tripResponse.data;
            const bookings = bookingResponse.data.bookings || [];
            const expenses = expenseResponse.data.expenses || [];
            const itineraries = itineraryResponse.data.itineraries || [];

            setExpenses(expenses);

            const totalBudget = Number(trip.budget || 0);

            const bookingSpent = bookings.reduce(
                (sum, booking) => sum + Number(booking.amount || 0),
                0
            );

            const expenseSpent = expenses.reduce(
                (sum, expense) => sum + Number(expense.amount || 0),
                0
            );

            const itinerarySpent = itineraries.reduce(
                (sum, item) => sum + Number(item.estimatedCost || 0),
                0
            );

            const totalSpent = bookingSpent + expenseSpent + itinerarySpent;
            const remainingBudget = totalBudget - totalSpent;

            let budgetId = null;
            try {
                const budgetResponse = await getBudgetByTripId(currentTripId);
                if (budgetResponse?.data?.budgetId) {
                    budgetId = budgetResponse.data.budgetId;
                }
            } catch (error) {
                console.log("No budget found for this trip");
            }

            setBudget({
                budgetId: budgetId,
                tripId: currentTripId,
                totalBudget: totalBudget || "",
                remainingBudget: remainingBudget || "",
                currency: trip.currency || "INR"
            });

            setSummary({
                totalBudget,
                totalSpent,
                remainingBudget,
                totalExpenses: expenses.length
            });

        } catch (error) {
            console.log("Error loading budget:", error);
        }
    };

    /*
    ====================================
    Load Expenses
    ====================================
    */

    const loadExpenses = async () => {
        try {
            const response = await getTripExpenses(currentTripId);
            setExpenses(response.data.expenses || []);
        } catch (error) {
            console.log("Error loading expenses:", error);
            setExpenses([]);
        }
    };

    /*
    ====================================
    Navigation Handler
    ====================================
    */

    const handleNextNavigation = () => {
        const hasBudget = budget.budgetId !== null || summary.totalBudget > 0;
        
        if (!hasBudget) {
            alert("Please create a budget before continuing.");
            return;
        }

        if (isExpensesStep) {
            navigate(`/itinerary/${currentTripId}`);
        } else {
            navigate(`/expenses/${currentTripId}`);
        }
    };

    return (
        <div className="budget-dashboard-page">
            <div className="budget-bg-decoration">
                <div className="bg-shape shape-1"></div>
                <div className="bg-shape shape-2"></div>
                <div className="bg-shape shape-3"></div>
            </div>

            <div className="budget-container-main">
                {/* Progress Section */}
                <div className="progress-section">
                    <div className="progress-header">
                        <div className="progress-title">
                            <h3>
                                <FaWallet className="section-icon" />
                                {pageTitle}
                            </h3>
                            <p>{pageSubtitle}</p>
                        </div>
                        <div className="progress-step">
                            Step {currentStep} of 6
                        </div>
                    </div>
                    <ProgressBar currentStep={currentStep} />
                </div>

                {/* Summary Cards */}
                <div className="summary-cards-grid">
                    <div className="summary-card total-budget">
                        <div className="summary-icon">
                            <FaWallet />
                        </div>
                        <div className="summary-content">
                            <span className="summary-label">Total Budget</span>
                            <span className="summary-value">₹{summary.totalBudget.toLocaleString()}</span>
                        </div>
                    </div>
                    <div className="summary-card total-spent">
                        <div className="summary-icon">
                            <FaMoneyBillWave />
                        </div>
                        <div className="summary-content">
                            <span className="summary-label">Total Spent</span>
                            <span className="summary-value">₹{summary.totalSpent.toLocaleString()}</span>
                        </div>
                    </div>
                    <div className="summary-card remaining">
                        <div className="summary-icon">
                            <FaRupeeSign />
                        </div>
                        <div className="summary-content">
                            <span className="summary-label">Remaining</span>
                            <span className="summary-value">₹{summary.remainingBudget.toLocaleString()}</span>
                        </div>
                    </div>
                    <div className="summary-card expenses-count">
                        <div className="summary-icon">
                            <FaChartPie />
                        </div>
                        <div className="summary-content">
                            <span className="summary-label">Total Expenses</span>
                            <span className="summary-value">{summary.totalExpenses}</span>
                        </div>
                    </div>
                </div>

                {/* Budget Progress */}
                <div className="budget-progress-section">
                    <BudgetProgress
                        totalBudget={summary.totalBudget}
                        totalSpent={summary.totalSpent}
                    />
                </div>

                {/* Budget Form - Always Visible */}
                <div className="budget-form-wrapper">
                    <div className="budget-form-card">
                        <div className="card-header">
                            <h3>
                                {editingBudget ? <FaEdit /> : <FaPlusCircle />}
                                {editingBudget ? "Edit Budget" : "Create Budget"}
                            </h3>
                            {budget.budgetId && (
                                <button 
                                    className="delete-budget-btn"
                                    onClick={handleDeleteBudget}
                                >
                                    <FaTrash /> Delete
                                </button>
                            )}
                        </div>
                        <BudgetForm
                            budget={budget}
                            handleBudgetChange={handleBudgetChange}
                            handleBudgetSave={handleBudgetSave}
                            handleDeleteBudget={handleDeleteBudget}
                            editingBudget={editingBudget}
                            isLoading={isLoading}
                        />
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="budget-content-grid">
                    {/* Left Column - Expense Form */}
                    <div className="budget-left-column">
                        {/* Expense Form - Always Visible when budget exists */}
                        {budget.budgetId ? (
                            <div className="expense-form-wrapper">
                                <div className="expense-form-header">
                                    <h3>
                                        <FaReceipt className="header-icon" />
                                        {editingExpense ? "Edit Expense" : "Add New Expense"}
                                    </h3>
                                    {editingExpense && (
                                        <button 
                                            className="cancel-edit-btn"
                                            onClick={() => {
                                                setEditingExpense(false);
                                                setExpense({
                                                    expenseId: null,
                                                    tripId: Number(tripId),
                                                    budgetId: budget.budgetId,
                                                    title: "",
                                                    description: "",
                                                    amount: "",
                                                    category: "FOOD",
                                                    expenseDate: "",
                                                    paidBy: "",
                                                    receiptUrl: ""
                                                });
                                            }}
                                        >
                                            <FaTimes /> Cancel
                                        </button>
                                    )}
                                </div>
                                <div className="expense-form-card">
                                    <ExpenseForm
                                        expense={expense}
                                        handleExpenseChange={handleExpenseChange}
                                        handleExpenseSave={handleExpenseSave}
                                        editingExpense={editingExpense}
                                        isLoading={isLoading}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="expense-placeholder">
                                <div className="placeholder-icon">💰</div>
                                <h4>Create a budget first</h4>
                                <p>Set up your trip budget to start tracking expenses</p>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Expense Table */}
                    <div className="budget-right-column">
                        <div className="expense-table-card">
                            <div className="card-header">
                                <h3>
                                    <FaChartPie />
                                    Expense History
                                </h3>
                                <span className="expense-count">
                                    {expenses.length} entries
                                </span>
                            </div>
                            {expenses.length === 0 ? (
                                <div className="empty-expenses">
                                    <div className="empty-icon">📊</div>
                                    <h4>No expenses recorded yet</h4>
                                    <p>Start tracking your trip expenses</p>
                                    {budget.budgetId && (
                                        <button 
                                            className="add-expense-empty-btn"
                                            onClick={() => {
                                                setShowExpenseForm(true);
                                                document.querySelector('.expense-form-wrapper')?.scrollIntoView({ 
                                                    behavior: 'smooth', 
                                                    block: 'center' 
                                                });
                                            }}
                                        >
                                            <FaPlusCircle /> Add Your First Expense
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <ExpenseTable
                                    expenses={expenses}
                                    handleEditExpense={handleEditExpense}
                                    handleDeleteExpense={handleDeleteExpense}
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="navigation-buttons">
                    <button
                        className="back-btn"
                        onClick={() => navigate(`/hotels/${currentTripId}`)}
                    >
                        <FaArrowLeft /> Back
                    </button>
                    <button
                        className="next-btn"
                        onClick={handleNextNavigation}
                    >
                        Next: Itinerary <FaArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}