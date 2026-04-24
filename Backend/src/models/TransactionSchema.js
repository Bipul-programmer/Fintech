const mongoose = require("mongoose");

const TransactionSchema = mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },
    type : {
        type : String,
        enum : ["INCOME", "EXPENSE"],
        required : true,
    },
    amount : {
        type : Number,
        required : true,
    },
    category: {
        type: String,
        enum : ['Salary' , 'Food' , 'Rent' , 'Utilities' , 'Entertainment' , 'Travel' , 'Shopping' , 'Bills' , 'Health' , 'Other'],
        default : 'Other'
    },
    status : {
        type : String,
        enum : ["PENDING" , "COMPLETED" , "FAILED"],
        default : "COMPLETED"
    },
    description : {
        type : String,
    },
    recipientAccount : {
        type : String,
    }
} , {timestamps : true});

module.exports = mongoose.model("Transaction", TransactionSchema);
