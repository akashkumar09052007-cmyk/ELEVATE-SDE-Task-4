const express = require("express");
const router = express.Router();

const {
    adminLogin,
    getApplications,
    approveApplication,
    rejectApplication,
    getCertificates,
    revokeCertificate
} = require("../controllers/adminController");

const protectAdmin = require("../middleware/authMiddleware");

// Public admin login
router.post("/login", adminLogin);

// Protected admin APIs
router.get("/applications", protectAdmin, getApplications);

router.patch(
    "/applications/:applicationId/approve",
    protectAdmin,
    approveApplication
);

router.patch(
    "/applications/:applicationId/reject",
    protectAdmin,
    rejectApplication
);

router.get("/certificates", protectAdmin, getCertificates);

// PDF specifies GET for certificate revocation
router.get(
    "/certificates/:certificateId/revoke",
    protectAdmin,
    revokeCertificate
);

module.exports = router;