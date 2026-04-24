const BillServices = require("../services/BillService");

const createBill = async (req , res) => {
    try {
        const {billName , dueDate , amount , isRecurring , recurringFrequency} = req.body;

        // FIXED: added await
        const newBill = await BillServices.createBill(req.user.id , {billName , dueDate , amount , isRecurring , recurringFrequency});

        res.status(201).json({
            success : true,
            data: newBill,
        });
    }
    catch (error) {
        res.status(400).json({
            success : false,
            message : error.message,
        });
    }
};

const getUserBills = async (req , res) => {
    try {
        // FIXED: added await
        const bills = await BillServices.getUserBills(req.user.id);

        res.status(200).json({
            success : true,
            data: bills,
        });
    }
    catch (error) {
        res.status(400).json({
            success : false,
            message : error.message,
        });
    }
};

const markBillAsPaid = async (req , res) => {
    try {
        // FIXED: added await
        const bill = await BillServices.markBillAsPaid(req.params.id);

        res.status(200).json({
            success : true,
            data: bill,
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
    createBill,
    getUserBills,
    markBillAsPaid,
};
