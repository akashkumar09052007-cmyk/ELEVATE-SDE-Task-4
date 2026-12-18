const express = require("express");
const router = express.Router();

const {
    requestCertificate,
    trackApplication
} = require("../controllers/applicationController");

router.post("/", requestCertificate);

router.get("/track/:applicationId", trackApplication);

module.exports = router;