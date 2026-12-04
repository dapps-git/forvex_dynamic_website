const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    folder: { type: String, default: "uploaded" },
    name: { type: String, required: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    variant: { type: String, default: "" },
    category: { type: String, default: "SUV" },
    transmission: { type: String, default: "Automatic" },
    colour: { type: String, default: "" },
    fuel: { type: String, default: "Diesel" },
    year: { type: Number, default: 2020 },
    kmsDriven: { type: String, default: "" },
    registration: { type: String, default: "" },
    ownership: { type: String, default: "1st" },
    serviceHistory: { type: String, default: "Available" },
    accidentOrReplacement: { type: String, default: "Nil" },
    expectedPrice: { type: String, default: "" },
    priceNumeric: { type: Number, default: 0 },
    seats: { type: Number, default: 5 },
    badge: { type: String, default: "" },
    images: { type: [String], default: [] },
  },
  { timestamps: true }
);

carSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.models.Car || mongoose.model("Car", carSchema);

