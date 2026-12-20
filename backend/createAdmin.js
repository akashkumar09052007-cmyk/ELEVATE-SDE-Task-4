require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");

async function createAdmin() {
    try {
        await connectDB();

        const username = process.env.ADMIN_USERNAME;
        const password = process.env.ADMIN_PASSWORD;

        if (!username || !password) {
            throw new Error("Admin credentials missing in .env");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await Admin.findOneAndUpdate({ username }, {
            username,
            password: hashedPassword
        }, {
            upsert: true,
            new: true,
            runValidators: true
        });

        console.log("Admin created/updated successfully!");
        console.log("Username:", username);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
    }
}

createAdmin();