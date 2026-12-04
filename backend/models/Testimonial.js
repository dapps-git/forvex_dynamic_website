const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, default: "Kerala, India" },
    vehicle: { type: String, default: "" },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    quote: { type: String, required: true },
  },
  { timestamps: true }
);

testimonialSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports =
  mongoose.models.Testimonial ||
  mongoose.model("Testimonial", testimonialSchema);

