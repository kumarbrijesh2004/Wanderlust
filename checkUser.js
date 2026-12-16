
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const User = require("./models/user");

async function checkUser() {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("Connected to MongoDB!");
        console.log("Database Name:", mongoose.connection.name);
        console.log("MongoDB Host:", mongoose.connection.host);

        const users = await User.find({});

        console.log("Total Users:", users.length);
        console.log("All Usernames:", users.map(u => u.username));

        const user = await User.findOne({
            username: "delta-student"
        });

        if (!user) {
            console.log("User not found!");
            return;
        }

        console.log("Username:", user.username);

        const result = await user.authenticate("helloworld");

        console.log("Password correct:", !!result.user);

    } catch (err) {
        console.log("Error:", err);
    } finally {
        await mongoose.disconnect();
    }
}

checkUser();
