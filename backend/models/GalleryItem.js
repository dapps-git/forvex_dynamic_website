const mongoose = require("mongoose");

const galleryItemSchema = new mongoose.Schema(
  {
    src: { type: String, required: true },
    publicId: { type: String, default: "" },
    title: { type: String, default: "Happy Delivery" },
    subtitle: { type: String, default: "Delivered with Forvex Drives" },
  },
  { timestamps: true }
);

galleryItemSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports =
  mongoose.models.GalleryItem ||
  mongoose.model("GalleryItem", galleryItemSchema);

