if (process.env.NODE_ENV != "production") {
    require("dotenv").config({ path: "../.env" });
}

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

const MONGO_URL = process.env.MONGO_URL;

main()
.then(() => {
    console.log("connected to DB");
})
.catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});

    let deltaUser = await User.findOne({ username: "delta-student" });

    if (!deltaUser) {
        const fakeUser = new User({
            email: "student@gmail.com",
            username: "delta-student",
        });
        deltaUser = await User.register(fakeUser, "helloworld");
    }

    const updatedData = [];

    for (let obj of initData.data) {
        let geometry = {
            type: "Point",
            coordinates: [77.209, 28.6139], // Fallback coordinates (New Delhi)
        };

        try {
            let response = await geocodingClient
                .forwardGeocode({
                    query: `${obj.location}, ${obj.country}`,
                    limit: 1,
                })
                .send();

            if (response.body.features && response.body.features.length > 0) {
                geometry = response.body.features[0].geometry;
            }
        } catch (err) {
            console.log(`Geocoding skipped for ${obj.location}`);
        }

        updatedData.push({
            ...obj,
            owner: deltaUser._id,
            geometry: geometry,
        });
    }

    await Listing.insertMany(updatedData);
    console.log("data was initialized with owner: delta-student and geometry!");
    mongoose.connection.close();
};

initDB();