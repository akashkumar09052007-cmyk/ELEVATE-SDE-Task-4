const Admin = require("../models/Admin");
const Application = require("../models/Application");
const Certificate = require("../models/Certificate");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { randomUUID } = require("crypto");

// Admin Login
const adminLogin = async(req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        const admin = await Admin.findOne({ username });

        if (!admin || !(await bcrypt.compare(password, admin.password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        const token = jwt.sign({ id: admin._id, username: admin.username },
            process.env.JWT_SECRET, { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Admin login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Admin List Applications
const getApplications = async(req, res) => {
    try {
        const applications = await Application.find().sort({
            submittedAt: -1
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Approve Application
const approveApplication = async(req, res) => {
    try {
        const { applicationId } = req.params;

        const application = await Application.findOne({ applicationId });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        if (application.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "Only pending applications can be approved"
            });
        }

        const certificateId = "CERT-" + randomUUID();

        await Certificate.create({
            certificateId,
            applicationId,
            status: "Valid"
        });

        application.status = "Approved";
        await application.save();

        res.status(200).json({
            success: true,
            message: "Application approved successfully",
            certificateId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Reject Application
const rejectApplication = async(req, res) => {
    try {
        const { applicationId } = req.params;
        const { reason } = req.body || {};

        const application = await Application.findOne({ applicationId });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        if (application.status !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "Only pending applications can be rejected"
            });
        }

        application.status = "Rejected";
        await application.save();

        res.status(200).json({
            success: true,
            message: "Application rejected successfully",
            reason: reason || "No reason provided"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Admin List Certificates
const getCertificates = async(req, res) => {
    try {
        const certificates = await Certificate.find().sort({
            issuedOn: -1
        });

        res.status(200).json({
            success: true,
            count: certificates.length,
            certificates
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Revoke Certificate
const revokeCertificate = async(req, res) => {
    try {
        const { certificateId } = req.params;

        const certificate = await Certificate.findOne({ certificateId });

        if (!certificate) {
            return res.status(404).json({
                success: false,
                message: "Certificate not found"
            });
        }

        if (certificate.status === "Revoked") {
            return res.status(400).json({
                success: false,
                message: "Certificate is already revoked"
            });
        }

        certificate.status = "Revoked";
        await certificate.save();

        res.status(200).json({
            success: true,
            message: "Certificate revoked successfully",
            certificateId,
            status: certificate.status
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    adminLogin,
    getApplications,
    approveApplication,
    rejectApplication,
    getCertificates,
    revokeCertificate
};