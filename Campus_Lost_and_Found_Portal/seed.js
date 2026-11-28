require("dotenv").config();

const mongoose = require("mongoose");
const Item = require("./models/Item");
const User = require("./models/User");

async function addSampleItems() {
  try {
    await mongoose.connect(process.env.MONGODB_URI ||
      "mongodb://127.0.0.1:27017/campus_lost_found");

    let sampleUser = await User.findOne({ email: "sample@campus.com" });

    if (!sampleUser) {
      const bcrypt = require("bcryptjs");
      const password = await bcrypt.hash("sample123", 10);
      sampleUser = await User.create({
        name: "Sample Student",
        email: "sample@campus.com",
        password: password
      });
    }

    const count = await Item.countDocuments();
    if (count === 0) {
      const today = new Date();
      const sampleItems = [
        ["Black Wallet", "Accessories", "A black wallet with a student card inside.", "Library", "found"],
        ["Blue Water Bottle", "Other", "A blue water bottle left on a desk.", "Cafeteria", "found"],
        ["Programming Book", "Books", "A programming textbook with a name written inside.", "Block A", "lost"],
        ["Wireless Earbuds", "Electronics", "Small white wireless earbuds in a case.", "Auditorium", "lost"],
        ["Student ID Card", "ID Card", "Student ID card found near the entrance.", "Main Gate", "found"],
        ["Grey Hoodie", "Clothing", "A grey hoodie left after class.", "Block B", "lost"],
        ["USB Drive", "Electronics", "A black USB drive.", "Computer Lab", "found"],
        ["Calculator", "Electronics", "Scientific calculator with a blue cover.", "Block C", "lost"],
        ["Key Chain", "Accessories", "A key chain with two keys.", "Sports Ground", "found"],
        ["Notebook", "Books", "A green notebook with class notes.", "Seminar Hall", "lost"]
      ];

      const records = sampleItems.map((entry, index) => ({
        itemName: entry[0],
        category: entry[1],
        description: entry[2],
        location: entry[3],
        listingType: entry[4],
        itemDate: new Date(today.getTime() - index * 86400000),
        owner: sampleUser._id
      }));

      await Item.insertMany(records);
      console.log("10 sample items added.");
    } else {
      console.log("Items already exist. Sample items were not added again.");
    }

    console.log("Sample user: sample@campus.com / sample123");
    console.log("Change the sample password if you use this account.");
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addSampleItems();
