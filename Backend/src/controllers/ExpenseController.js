const ExpenseServices = require("../services/ExpenseService");

const addExpense = async (req , res) => {
    try {
        const {title , amount , category , date} = req.body;

        // FIXED: added await and removed the extra whitespaces
        const newExpenses = await ExpenseServices.addExpense(req.user.id , {title , amount , category , date});

        res.status(201).json({
            success : true,
            data: newExpenses,
        });
    }
    catch (error) {
        res.status(400).json({
            success : false,
            message : error.message,
        });
    }
};

const getUserExpenses = async (req , res) => {
    try {
        // FIXED: added await
        const expenses = await ExpenseServices.getUserExpenses(req.user.id);

        res.status(200).json({
            success : true,
            data: expenses,
        });
    }
    catch (error) {
        res.status(400).json({
            success : false,
            message : error.message,
        });
    }
};

module.exports = {
    addExpense,
    getUserExpenses,
};
