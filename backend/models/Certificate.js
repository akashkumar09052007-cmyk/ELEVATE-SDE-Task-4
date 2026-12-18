const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
    certificateId: {
        type: String,
        unique: true,
        required: true
    },

    applicationId: {
        type: String,
        required: true,
        ref: "Application"
    },

    issuedOn: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ["Valid", "Revoked"],
        default: "Valid"
    }

});

const Certificate = mongoose.model(
    "Certificate",
    certificateSchema
);

module.exports = Certificate;