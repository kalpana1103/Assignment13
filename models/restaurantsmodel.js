const mongoose = require("mongoose");

const restaurantsSchema = new mongoose.Schema({
  address: {
    building: String,
    coord: [Number],   // Array of numbers
    street: String,
    zipcode: String
  },
  borough: String,
  cuisine: String,
  grades: [
    {
      date: String,
      grade: String,
      score: Number
    }
  ],
  name: String,
  restaurant_id: String
});

module.exports = mongoose.model("Restaurants", restaurantsSchema);
