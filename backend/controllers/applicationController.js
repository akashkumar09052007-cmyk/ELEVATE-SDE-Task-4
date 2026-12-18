const Application = require("../models/Application");
const { randomUUID } = require("crypto");

// 1. Request Certificate
const requestCertificate = async(req, res) => {
    try {
        const { name, phone, gender, city, state } = req.body;

        // Validate required fields
        if (!name || !phone || !gender || !city || !state) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Generate unique Application ID
        const applicationId = "APP-" + randomUUID();

        // Save application
        const application = await Application.create({
            applicationId,
            name,
            phone,
            gender,
            city,
            state
        });

        res.status(201).json({
            success: true,
            message: "Certificate application submitted successfully",
            applicationId: application.applicationId,
            status: application.status
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Track Application
const trackApplication = async(req, res) => {
    try {
        const { applicationId } = req.params;

        const application = await Application.findOne({
            applicationId
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            applicationId: application.applicationId,
            name: application.name,
            status: application.status,
            submittedAt: application.submittedAt
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    requestCertificate,
    trackApplication
};