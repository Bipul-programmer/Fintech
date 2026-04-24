const TransactionServices = require("../services/TransactionService");

const createTransaction = async (req , res) => {
    try {
        const {type , amount , category , description , recipientAccount} = req.body;

        // FIXED: Added await and passed data properly
        const newTransaction = await TransactionServices.createTransaction(req.user.id , {type , amount , category , description , recipientAccount});

        res.status(201).json({
            success : true,
            // FIXED: Returned newTransaction instead of newUser
            data: newTransaction,
        });
    }
    catch (error) {
        res.status(400).json({
            success : false,
            message : error.message,
        });
    }
};

const getUserTransactions = async (req , res) => {
    try {
        // FIXED: Added await here so it doesn't return an empty Promise
        const transactions = await TransactionServices.getUserTransactions(req.user.id);

        res.status(200).json({
            success : true,
            data: transactions,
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
    createTransaction,
    getUserTransactions,
};
