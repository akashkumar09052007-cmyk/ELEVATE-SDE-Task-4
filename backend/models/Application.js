const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    applicationId: {
        type: String,
        unique: true,
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true
    },

    gender: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    state: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending"
    },

    submittedAt: {
        type: Date,
        default: Date.now
    }

});

const Application = mongoose.model(
    "Application",
    applicationSchema
);

module.exports = Application;