const mongoose = require("mongoose");

const BillSchema = mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },
    billName : {
        type : String,
        required : true,
    },
    dueDate : {
        type : Date,
        required : true,
    },
    amount : {
        type : Number,
        required : true,
    },
    status : {
        type : String,
        enum : ["UNPAID" , "PAID" , "OVERDUE"],
        default : "UNPAID",
    },
    isRecurring : {
        type : Boolean,
        default : false,
    },
    recurringFrequency : {
        type : String,
        enum : ["WEEKLY" , "MONTHLY" , "YEARLY" , "NONE"],
        default : "NONE",
    }
} , {timestamps : true});

module.exports = mongoose.model("Bill", BillSchema);
